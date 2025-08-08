
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Calendar, ShoppingBag, CreditCard } from 'lucide-react';

interface RequestTypeBadgeProps {
  requestType: 'rental' | 'try_on' | 'purchase';
  className?: string;
}

const RequestTypeBadge: React.FC<RequestTypeBadgeProps> = ({ requestType, className }) => {
  if (requestType === 'try_on') {
    return (
      <Badge className={`bg-blue-500 text-white border-blue-600 px-4 py-2 text-sm font-bold uppercase tracking-wide shadow-md ${className}`}>
        <Calendar className="h-4 w-4 mr-2" />
        Try-On Request
      </Badge>
    );
  }

  if (requestType === 'purchase') {
    return (
      <Badge className={`bg-green-500 text-white border-green-600 px-4 py-2 text-sm font-bold uppercase tracking-wide shadow-md ${className}`}>
        <CreditCard className="h-4 w-4 mr-2" />
        Purchase Request
      </Badge>
    );
  }

  return (
    <Badge className={`bg-purple-500 text-white border-purple-600 px-4 py-2 text-sm font-bold uppercase tracking-wide shadow-md ${className}`}>
      <ShoppingBag className="h-4 w-4 mr-2" />
      Rental Request
    </Badge>
  );
};

export default RequestTypeBadge;
