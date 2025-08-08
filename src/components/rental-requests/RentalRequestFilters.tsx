
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface RentalRequestFiltersProps {
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (value: string) => void;
  requestTypeFilter: string;
  onRequestTypeFilterChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
}

const RentalRequestFilters: React.FC<RentalRequestFiltersProps> = ({
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  requestTypeFilter,
  onRequestTypeFilterChange,
  sortBy,
  onSortByChange
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <Select value={requestTypeFilter} onValueChange={onRequestTypeFilterChange}>
        <SelectTrigger className="w-full md:w-48">
          <SelectValue placeholder="Filter by type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="rental">Rentals</SelectItem>
          <SelectItem value="try_on">Try-Ons</SelectItem>
          <SelectItem value="purchase">Purchases</SelectItem>
        </SelectContent>
      </Select>

      <Select value={statusFilter} onValueChange={onStatusFilterChange}>
        <SelectTrigger className="w-full md:w-48">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="owner_contacted">Owner Contacted</SelectItem>
          <SelectItem value="approved">Approved</SelectItem>
          <SelectItem value="converted_to_rental">Converted</SelectItem>
          <SelectItem value="rejected">Rejected</SelectItem>
        </SelectContent>
      </Select>

      <Select value={priorityFilter} onValueChange={onPriorityFilterChange}>
        <SelectTrigger className="w-full md:w-48">
          <SelectValue placeholder="Filter by priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Priority</SelectItem>
          <SelectItem value="normal">Normal</SelectItem>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="urgent">Urgent</SelectItem>
        </SelectContent>
      </Select>

      <Select value={sortBy} onValueChange={onSortByChange}>
        <SelectTrigger className="w-full md:w-48">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="created_at">Date Created</SelectItem>
          <SelectItem value="preferred_date">Preferred Date</SelectItem>
          <SelectItem value="customer_name">Customer Name</SelectItem>
          <SelectItem value="request_type">Request Type</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default RentalRequestFilters;
