
import React from 'react';
import { CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { RentalWithDressName } from '@/hooks/useRentals';
import RentalActions from './RentalActions';

interface RentalHeaderProps {
  rental: RentalWithDressName;
  onUpdate: () => void;
}

const RentalHeader: React.FC<RentalHeaderProps> = ({ rental, onUpdate }) => {
  return (
    <div className="flex justify-between items-start">
      <div>
        <CardTitle className="text-lg flex items-center gap-2">
          {rental.renter_name}
          {rental.status === 'completed' && <span className="text-xl">🎉</span>}
        </CardTitle>
        <p className="text-sm text-gray-600">Dress #{rental.dresses?.dress_number}</p>
        <div className="flex items-center gap-2 mt-2">
          <Calendar className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium">
            Wearing: {format(parseISO(rental.rental_start_date), 'MMM d, yyyy')}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge 
          variant={rental.status === 'completed' ? 'default' : 'secondary'} 
          className={rental.status === 'completed' ? 'bg-green-600' : ''}
        >
          {rental.status === 'completed' ? '✨ Completed' : rental.status}
        </Badge>
        <RentalActions rental={rental} onUpdate={onUpdate} />
      </div>
    </div>
  );
};

export default RentalHeader;
