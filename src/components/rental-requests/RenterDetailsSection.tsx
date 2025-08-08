
import React from 'react';
import { Phone, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface RenterDetailsSectionProps {
  request: DressRequestWithDress;
}

const RenterDetailsSection: React.FC<RenterDetailsSectionProps> = ({ request }) => {
  return (
    <div className="bg-blue-50 p-4 rounded-lg">
      <div className="text-sm font-medium text-blue-900 mb-3">Renter Details</div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium">Contact:</span>
            <span className="text-sm">{request.contact_info}</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium">Rent Date:</span>
            <span className="text-sm">
              {format(new Date(request.preferred_rental_date), 'MMM d, yyyy')}
            </span>
          </div>
          {request.backup_rental_date && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-400" />
              <span className="text-sm font-medium text-slate-600">Backup:</span>
              <span className="text-sm text-slate-600">
                {format(new Date(request.backup_rental_date), 'MMM d, yyyy')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RenterDetailsSection;
