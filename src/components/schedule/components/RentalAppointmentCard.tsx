
import React from 'react';
import { Package, Calendar, User, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { RentalWithDressName } from '@/hooks/useRentals';
import { getActivityType } from '../utils/appointmentUtils';

interface RentalAppointmentCardProps {
  rental: RentalWithDressName;
  compact?: boolean;
  expanded?: boolean;
}

const RentalAppointmentCard: React.FC<RentalAppointmentCardProps> = ({
  rental,
  compact = false,
  expanded = false
}) => {
  const activityType = getActivityType(rental);

  if (expanded) {
    return (
      <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 rounded-lg p-4 text-sm shadow-soft hover:shadow-nature transition-all duration-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-primary-100 rounded-lg">
            <Package className="h-4 w-4 text-primary-700" />
          </div>
          <span className="font-semibold text-primary-900">
            Dress #{rental.dresses?.dress_number}
          </span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary-800">
            <Calendar className="h-3 w-3" />
            <span className="font-medium">{activityType}</span>
          </div>
          
          <div className="flex items-center gap-2 text-primary-700">
            <User className="h-3 w-3" />
            <span>{rental.renter_name}</span>
          </div>
          
          {rental.pickup_time && activityType === 'Owner Drop-off' && (
            <div className="flex items-center gap-2 text-primary-700">
              <Clock className="h-3 w-3" />
              <span>{format(new Date(rental.pickup_time), 'h:mm a')}</span>
            </div>
          )}
          
          {rental.drop_off_time && activityType === 'Owner Pickup' && (
            <div className="flex items-center gap-2 text-primary-700">
              <Clock className="h-3 w-3" />
              <span>{format(new Date(rental.drop_off_time), 'h:mm a')}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 rounded-lg p-3 shadow-soft hover:shadow-nature transition-all duration-200 ${compact ? 'text-xs' : 'text-sm'}`}>
      <div className="flex items-center gap-2 mb-2">
        <Package className="h-3 w-3 text-primary-600" />
        <span className="font-medium text-primary-900 truncate">
          Dress #{rental.dresses?.dress_number}
        </span>
      </div>
      <div className="text-primary-700 text-xs font-medium">{activityType}</div>
      <div className="flex items-center gap-1 text-xs text-primary-600 mt-1">
        <User className="h-2 w-2" />
        <span className="truncate">{rental.renter_name}</span>
      </div>
      {rental.pickup_time && activityType === 'Owner Drop-off' && (
        <div className="flex items-center gap-1 text-xs text-primary-600 mt-1">
          <Clock className="h-2 w-2" />
          <span>{format(new Date(rental.pickup_time), 'h:mm a')}</span>
        </div>
      )}
    </div>
  );
};

export default RentalAppointmentCard;
