
import React from 'react';
import { DressRequestWithDress } from '@/types/rentalRequests';
import RentalRequestCard from './RentalRequestCard';

interface RentalRequestsListProps {
  requests: DressRequestWithDress[];
  onUpdate: () => void;
}

const RentalRequestsList: React.FC<RentalRequestsListProps> = ({ requests, onUpdate }) => {
  if (requests.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-slate-400 text-lg mb-2">No rental requests found</div>
        <div className="text-slate-500">
          Requests from your public site will appear here for review
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {requests.map((request) => (
        <RentalRequestCard
          key={request.id}
          request={request}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default RentalRequestsList;
