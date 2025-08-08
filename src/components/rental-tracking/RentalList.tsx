
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { RentalWithDressName } from '@/hooks/useRentals';
import RentalTracker from './RentalTracker';

interface RentalListProps {
  rentals: RentalWithDressName[];
  isLoading: boolean;
  error: Error | null;
  searchQuery: string;
  statusFilter: string;
  dateFilter: string;
  onRefetch: () => void;
}

const RentalList: React.FC<RentalListProps> = ({
  rentals,
  isLoading,
  error,
  onRefetch
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <p>Loading rentals...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 p-4">
        Error: {error.message}
      </div>
    );
  }

  if (rentals.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-gray-500">No rentals found matching your filters.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {rentals.map(rental => (
        <RentalTracker key={rental.id} rental={rental} onUpdate={onRefetch} />
      ))}
    </div>
  );
};

export default RentalList;
