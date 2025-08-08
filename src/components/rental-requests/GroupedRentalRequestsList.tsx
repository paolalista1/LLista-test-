
import React from 'react';
import { GroupedDressRequest } from '@/hooks/useGroupedDressRequests';
import GroupedRentalRequestCard from './GroupedRentalRequestCard';

interface GroupedRentalRequestsListProps {
  groupedRequests: GroupedDressRequest[];
  onUpdate: () => void;
}

const GroupedRentalRequestsList: React.FC<GroupedRentalRequestsListProps> = ({ 
  groupedRequests, 
  onUpdate 
}) => {
  if (groupedRequests.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-slate-400 text-lg mb-2">No active rental requests found</div>
        <div className="text-slate-500">
          New requests from your public site will appear here for review
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {groupedRequests.map((groupedRequest) => (
        <GroupedRentalRequestCard
          key={`${groupedRequest.dressId}-${groupedRequest.preferredDate}`}
          groupedRequest={groupedRequest}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default GroupedRentalRequestsList;
