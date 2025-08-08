
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { DressRequestWithDress } from '@/types/rentalRequests';
import RequestTypeBadge from './RequestTypeBadge';

interface RentalRequestHeaderProps {
  request: DressRequestWithDress;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'owner_contacted': return 'bg-blue-100 text-blue-800';
    case 'approved': return 'bg-green-100 text-green-800';
    case 'converted_to_rental': return 'bg-purple-100 text-purple-800';
    case 'rejected': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent': return 'bg-red-100 text-red-800';
    case 'high': return 'bg-orange-100 text-orange-800';
    case 'normal': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: string, requestType: 'rental' | 'try_on' | 'purchase') => {
  const statusMap = {
    pending: {
      rental: 'Rental pending',
      try_on: 'Try-on pending',
      purchase: 'Purchase pending'
    },
    owner_contacted: 'Owner contacted',
    approved: {
      rental: 'Rental approved',
      try_on: 'Try-on confirmed',
      purchase: 'Purchase approved'
    },
    converted_to_rental: 'Converted to rental',
    rejected: {
      rental: 'Rental rejected',
      try_on: 'Try-on declined',
      purchase: 'Purchase declined'
    },
    dress_unavailable: 'Dress unavailable'
  };
  
  const statusText = statusMap[status];
  if (typeof statusText === 'object') {
    return statusText[requestType] || status.replace('_', ' ');
  }
  return statusText || status.replace('_', ' ');
};

const RentalRequestHeader: React.FC<RentalRequestHeaderProps> = ({ request }) => {
  return (
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <RequestTypeBadge requestType={request.request_type} />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold">{request.customer_name}</h3>
            <Badge className={getStatusColor(request.request_status)}>
              {getStatusText(request.request_status, request.request_type)}
            </Badge>
            <Badge className={getPriorityColor(request.priority_level)}>
              {request.priority_level}
            </Badge>
          </div>
          <div className="text-sm text-slate-600">
            Requested {format(new Date(request.created_at), 'MMM d, yyyy • h:mm a')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentalRequestHeader;
