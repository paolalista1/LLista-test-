
import { useMemo } from 'react';
import { DressRequestWithDress } from '@/types/rentalRequests';

export interface GroupedDressRequest {
  dressId: string;
  preferredDate: string;
  dress: DressRequestWithDress['dress'];
  primaryRequest: DressRequestWithDress;
  queuedRequests: DressRequestWithDress[];
  totalRequests: number;
}

export const useGroupedDressRequests = (requests: DressRequestWithDress[]) => {
  return useMemo(() => {
    // Filter out completed requests (including dress_unavailable)
    const activeRequests = requests.filter(req => 
      !['converted_to_rental', 'rejected', 'dress_unavailable'].includes(req.request_status)
    );

    // Group by dress_id + preferred_rental_date
    const groups = activeRequests.reduce((acc, request) => {
      const key = `${request.dress_id}-${request.preferred_rental_date}`;
      
      if (!acc[key]) {
        acc[key] = [];
      }
      
      acc[key].push(request);
      return acc;
    }, {} as Record<string, DressRequestWithDress[]>);

    // Convert to grouped format with primary/queue separation
    const groupedRequests: GroupedDressRequest[] = Object.values(groups)
      .map(groupRequests => {
        // Sort by created_at (first-come-first-served)
        const sortedRequests = groupRequests.sort((a, b) => 
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );

        const [primaryRequest, ...queuedRequests] = sortedRequests;

        return {
          dressId: primaryRequest.dress_id,
          preferredDate: primaryRequest.preferred_rental_date,
          dress: primaryRequest.dress,
          primaryRequest,
          queuedRequests,
          totalRequests: sortedRequests.length
        };
      })
      // Sort groups by primary request creation time
      .sort((a, b) => 
        new Date(a.primaryRequest.created_at).getTime() - 
        new Date(b.primaryRequest.created_at).getTime()
      );

    return groupedRequests;
  }, [requests]);
};
