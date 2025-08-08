
import React from 'react';
import { User, Phone } from 'lucide-react';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface OwnerDetailsSectionProps {
  request: DressRequestWithDress;
}

const OwnerDetailsSection: React.FC<OwnerDetailsSectionProps> = ({ request }) => {
  return (
    <div className="bg-green-50 p-4 rounded-lg">
      <div className="text-sm font-medium text-green-900 mb-3">Owner Information</div>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-slate-500" />
          <span className="text-sm font-medium">Owner:</span>
          <span className="text-sm">{request.dress.dress_owner || 'Not specified'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-slate-500" />
          <span className="text-sm font-medium">Contact:</span>
          <span className="text-sm">{request.dress.dress_owner_phone || 'Contact info not available'}</span>
        </div>
      </div>
    </div>
  );
};

export default OwnerDetailsSection;
