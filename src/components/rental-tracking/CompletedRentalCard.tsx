
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { RentalWithDressName } from '@/hooks/useRentals';

interface CompletedRentalCardProps {
  rental: RentalWithDressName;
}

const CompletedRentalCard: React.FC<CompletedRentalCardProps> = ({ rental }) => {
  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="font-medium text-lg">{rental.renter_name}</h3>
              <span className="text-xl">🎉</span>
            </div>
            <p className="text-sm text-gray-600">Dress #{rental.dresses?.dress_number}</p>
            <div className="flex items-center gap-2 mt-1">
              <Calendar className="h-3 w-3 text-blue-500" />
              <span className="text-xs text-gray-500">
                {format(parseISO(rental.rental_start_date), 'MMM d, yyyy')}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="bg-green-600 text-xs">
              ✨ Completed
            </Badge>
            <span className="text-sm font-medium text-green-600">
              ${rental.dresses?.rent_price || 0}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompletedRentalCard;
