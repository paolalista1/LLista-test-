
import React, { useState, useMemo } from 'react';
import { useDressRequests } from '@/hooks/useDressRequests';
import { useGroupedDressRequests } from '@/hooks/useGroupedDressRequests';
import RentalRequestsHeader from '@/components/rental-requests/RentalRequestsHeader';
import GroupedRentalRequestsList from '@/components/rental-requests/GroupedRentalRequestsList';
import RentalRequestFilters from '@/components/rental-requests/RentalRequestFilters';
import RentalConflictSummaryCard from '@/components/rental-requests/RentalConflictSummaryCard';
import CustomerWatchlist from '@/components/schedule/CustomerWatchlist';
import { DressRequest } from '@/types/rentalRequests';

const RentalRequests = () => {
  const { data: requests = [], isLoading, refetch } = useDressRequests();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [requestTypeFilter, setRequestTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('preferred_date');
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  // Filter and sort requests based on selected filters
  const filteredAndSortedRequests = useMemo(() => {
    let filtered = requests.filter(request => {
      if (statusFilter !== 'all' && request.request_status !== statusFilter) {
        return false;
      }
      if (priorityFilter !== 'all' && request.priority_level !== priorityFilter) {
        return false;
      }
      if (requestTypeFilter !== 'all' && request.request_type !== requestTypeFilter) {
        return false;
      }
      return true;
    });

    // Sort the filtered requests
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'preferred_date':
          return new Date(a.preferred_rental_date).getTime() - new Date(b.preferred_rental_date).getTime();
        case 'customer_name':
          return a.customer_name.localeCompare(b.customer_name);
        case 'request_type':
          return a.request_type.localeCompare(b.request_type);
        case 'created_at':
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
    });

    return filtered;
  }, [requests, statusFilter, priorityFilter, requestTypeFilter, sortBy]);

  // Group the filtered and sorted requests
  const groupedRequests = useGroupedDressRequests(filteredAndSortedRequests);

  const handleOpenWatchlist = () => setIsWatchlistOpen(true);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full text-base">
        <p>Loading rental requests...</p>
      </div>
    );
  }

  return (
    <div className="w-full py-10 px-8 text-base">
      <RentalRequestsHeader 
        totalRequests={requests.length} 
        onOpenWatchlist={handleOpenWatchlist}
      />
      
      <RentalConflictSummaryCard requests={requests} />
      
      <RentalRequestFilters
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        requestTypeFilter={requestTypeFilter}
        onRequestTypeFilterChange={setRequestTypeFilter}
        sortBy={sortBy}
        onSortByChange={setSortBy}
      />

      <GroupedRentalRequestsList
        groupedRequests={groupedRequests}
        onUpdate={refetch}
      />

      <CustomerWatchlist
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
      />
    </div>
  );
};

export default RentalRequests;
