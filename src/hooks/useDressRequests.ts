
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { DressRequest, DressRequestWithDress } from '@/types/rentalRequests';
import { toast } from 'sonner';

export const useDressRequests = () => {
  return useQuery({
    queryKey: ['dress-requests'],
    queryFn: async (): Promise<DressRequestWithDress[]> => {
      const { data, error } = await supabase
        .from('dress_requests')
        .select(`
          *,
          dress:dresses(
            dress_number,
            color,
            type,
            dress_owner,
            rent_price,
            dress_image_url
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching dress requests:', error);
        throw new Error(error.message);
      }

      return data || [];
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

export const useUpdateRequestStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      requestId, 
      status, 
      adminNotes 
    }: { 
      requestId: string; 
      status: DressRequest['request_status']; 
      adminNotes?: string;
    }) => {
      const updateData: any = { request_status: status };
      if (adminNotes !== undefined) {
        updateData.admin_notes = adminNotes;
      }

      const { error } = await supabase
        .from('dress_requests')
        .update(updateData)
        .eq('id', requestId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dress-requests'] });
      toast.success('Request status updated successfully');
    },
    onError: (error) => {
      console.error('Error updating request status:', error);
      toast.error('Failed to update request status');
    },
  });
};

export const useOwnerContactMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      requestId, 
      contactNotes,
      confirmed
    }: { 
      requestId: string; 
      contactNotes?: string;
      confirmed?: boolean;
    }) => {
      const updateData: any = {
        owner_contact_notes: contactNotes
      };

      if (confirmed === undefined) {
        // Just marking as contacted
        updateData.request_status = 'owner_contacted';
        updateData.owner_contacted_at = new Date().toISOString();
      } else if (confirmed) {
        // Owner confirmed availability
        updateData.request_status = 'approved';
        updateData.owner_confirmed_at = new Date().toISOString();
      } else {
        // Owner said not available
        updateData.request_status = 'rejected';
        updateData.admin_notes = 'Owner confirmed dress not available for requested dates';
      }

      const { error } = await supabase
        .from('dress_requests')
        .update(updateData)
        .eq('id', requestId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dress-requests'] });
      toast.success('Owner contact status updated');
    },
    onError: (error) => {
      console.error('Error updating owner contact:', error);
      toast.error('Failed to update owner contact status');
    },
  });
};

export const useConvertToRental = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: DressRequestWithDress) => {
      // Create the rental with smart defaults from the approved request
      const { data: rental, error: rentalError } = await supabase
        .from('rentals')
        .insert({
          dress_id: request.dress_id,
          renter_name: request.customer_name,
          rental_start_date: request.preferred_rental_date,
          rental_end_date: request.preferred_rental_date,
          status: 'pending',
          // Auto-complete "confirm with owner" since request was already approved
          confirmed_with_owner: true
        })
        .select()
        .single();

      if (rentalError) throw rentalError;

      // Update the primary request status with reference to rental
      const { error: requestError } = await supabase
        .from('dress_requests')
        .update({ 
          request_status: 'converted_to_rental',
          admin_notes: `Converted to rental ID: ${rental.id}`
        })
        .eq('id', request.id);

      if (requestError) throw requestError;

      // Handle queued requests efficiently
      const { data: queuedRequests, error: queueError } = await supabase
        .from('dress_requests')
        .select('id, customer_name')
        .eq('dress_id', request.dress_id)
        .eq('preferred_rental_date', request.preferred_rental_date)
        .in('request_status', ['pending', 'owner_contacted', 'approved'])
        .neq('id', request.id);

      if (queueError) {
        console.error('Error fetching queued requests:', queueError);
      } else if (queuedRequests && queuedRequests.length > 0) {
        // Update all queued requests to "dress_unavailable" status
        const { error: updateQueueError } = await supabase
          .from('dress_requests')
          .update({ 
            request_status: 'dress_unavailable',
            admin_notes: `Dress unavailable - rental created for ${request.customer_name} on ${request.preferred_rental_date}`
          })
          .in('id', queuedRequests.map(req => req.id));

        if (updateQueueError) {
          console.error('Error updating queued requests:', updateQueueError);
        }
      }

      return rental;
    },
    onSuccess: (_, request) => {
      queryClient.invalidateQueries({ queryKey: ['dress-requests'] });
      queryClient.invalidateQueries({ queryKey: ['rentals'] });
      toast.success('✅ Rental created - Owner confirmation pre-completed');
    },
    onError: (error) => {
      console.error('Error converting to rental:', error);
      toast.error('Failed to convert request to rental');
    },
  });
};
