
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface RentalStatusBadgeProps {
  status: string;
}

const RentalStatusBadge: React.FC<RentalStatusBadgeProps> = ({ status }) => {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending Owner Response';
      case 'confirmed':
        return 'Confirmed - Ready for Scheduling';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <Badge variant="outline" className={getStatusStyle(status)}>
      {getStatusText(status)}
    </Badge>
  );
};

export default RentalStatusBadge;
