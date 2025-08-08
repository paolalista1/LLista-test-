
import { supabase } from '@/integrations/supabase/client';
import { DressRequestWithDress } from '@/types/rentalRequests';

export interface DressRequestConflictInfo {
  hasConflict: boolean;
  conflictType: 'same-date-request' | 'same-date-rental' | '';
  conflictDetails: string;
  earlierRequestId?: string;
  earlierRequestCustomer?: string;
  earlierRequestTime?: string;
}

export const checkDressRequestConflicts = async (
  dressId: string, 
  requestDate: string, 
  currentRequestId?: string
): Promise<DressRequestConflictInfo> => {
  console.log('Checking dress request conflicts for:', { dressId, requestDate, currentRequestId });

  // Check for conflicting dress requests (pending, owner_contacted, approved)
  const { data: conflictingRequests, error: requestError } = await supabase
    .from('dress_requests')
    .select('id, customer_name, created_at, request_status, preferred_rental_date')
    .eq('dress_id', dressId)
    .eq('preferred_rental_date', requestDate)
    .in('request_status', ['pending', 'owner_contacted', 'approved'])
    .neq('id', currentRequestId || ''); // Exclude current request if updating

  if (requestError) {
    console.error('Error checking dress request conflicts:', requestError);
    throw new Error(requestError.message);
  }

  // Check for existing rentals on the same date
  const { data: conflictingRentals, error: rentalError } = await supabase
    .from('rentals')
    .select('renter_name, rental_start_date, rental_end_date')
    .eq('dress_id', dressId)
    .neq('status', 'cancelled')
    .lte('rental_start_date', requestDate)
    .gte('rental_end_date', requestDate);

  if (rentalError) {
    console.error('Error checking rental conflicts:', rentalError);
    throw new Error(rentalError.message);
  }

  console.log('Found conflicts:', { requests: conflictingRequests, rentals: conflictingRentals });

  // Check for rental conflicts first (higher priority than request conflicts)
  if (conflictingRentals && conflictingRentals.length > 0) {
    const conflictingRental = conflictingRentals[0];
    return {
      hasConflict: true,
      conflictType: 'same-date-rental',
      conflictDetails: `This dress is already rented to ${conflictingRental.renter_name} on ${requestDate}`
    };
  }

  // Check for request conflicts (first-come-first-served)
  if (conflictingRequests && conflictingRequests.length > 0) {
    // Sort by creation time to find the earliest request
    const sortedRequests = conflictingRequests.sort((a, b) => 
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
    
    const earliestRequest = sortedRequests[0];
    const createdDate = new Date(earliestRequest.created_at);
    
    return {
      hasConflict: true,
      conflictType: 'same-date-request',
      conflictDetails: `${earliestRequest.customer_name} already requested this dress for ${requestDate} on ${createdDate.toLocaleDateString()} at ${createdDate.toLocaleTimeString()}`,
      earlierRequestId: earliestRequest.id,
      earlierRequestCustomer: earliestRequest.customer_name,
      earlierRequestTime: earliestRequest.created_at
    };
  }

  return {
    hasConflict: false,
    conflictType: '',
    conflictDetails: ''
  };
};
