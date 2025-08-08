
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables } from '@/integrations/supabase/types';

export type OwnerRequestWithDress = Tables<'owner_requests'> & {
  dresses: { dress_number: string; dress_owner: string } | null;
};

const fetchOwnerRequests = async (): Promise<OwnerRequestWithDress[]> => {
  const { data, error } = await supabase
    .from('owner_requests')
    .select(`
      *,
      dresses (dress_number, dress_owner)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching owner requests:', error);
    throw new Error(error.message);
  }
  return (data as OwnerRequestWithDress[]) || [];
};

export const useOwnerRequests = () => {
  return useQuery<OwnerRequestWithDress[]>({
    queryKey: ['owner-requests'],
    queryFn: fetchOwnerRequests,
  });
};

export const useCreateOwnerRequest = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (requestData: {
      dress_id: string;
      requested_dates: { start: string; end: string };
      requester_name: string;
      notes?: string;
    }) => {
      const { error } = await supabase
        .from('owner_requests')
        .insert(requestData);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['owner-requests'] });
    },
  });
};

export const useUpdateOwnerRequest = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, updates }: { 
      id: string; 
      updates: Partial<Tables<'owner_requests'>> 
    }) => {
      const { error } = await supabase
        .from('owner_requests')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['owner-requests'] });
    },
  });
};
