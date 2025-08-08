
import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { RentalWithDressName } from '@/hooks/useRentals';
import RentalHeader from './RentalHeader';
import RentalTaskButtons from './RentalTaskButtons';
import RentalFinancialDetails from './RentalFinancialDetails';

interface RentalTrackerProps {
  rental: RentalWithDressName;
  onUpdate: () => void;
}

const RentalTracker: React.FC<RentalTrackerProps> = ({ rental, onUpdate }) => {
  const dressPrice = rental.dresses?.rent_price || 0;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <RentalHeader rental={rental} onUpdate={onUpdate} />
      </CardHeader>
      <CardContent>
        <RentalTaskButtons rental={rental} onUpdate={onUpdate} />
        <RentalFinancialDetails dressPrice={dressPrice} />
      </CardContent>
    </Card>
  );
};

export default RentalTracker;
