
import React from 'react';
import { format, parseISO } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { RentalWithDressName } from '@/hooks/useRentals';

interface CompletedRentalsProps {
  rentals: RentalWithDressName[] | undefined;
  isLoading: boolean;
  error: Error | null;
}

const CompletedRentals: React.FC<CompletedRentalsProps> = ({ 
  rentals, 
  isLoading, 
  error 
}) => {
  const completedRentals = React.useMemo(() => {
    if (!rentals) return [];
    
    return rentals
      .filter(rental => rental.status === 'completed')
      .sort((a, b) => {
        const dateA = parseISO(a.rental_start_date);
        const dateB = parseISO(b.rental_start_date);
        return dateB.getTime() - dateA.getTime(); // Most recent first
      });
  }, [rentals]);

  if (isLoading) return <p>Loading completed rentals...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle2 className="h-6 w-6 text-green-600" />
        <h2 className="text-2xl font-semibold">Completed Rentals</h2>
      </div>
      
      {completedRentals.length === 0 && (
        <Card>
          <CardContent className="p-6 text-center text-gray-500">
            No completed rentals yet.
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {completedRentals.map((rental) => (
          <Card key={rental.id} className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Dress #{rental.dresses?.dress_number || 'Unknown'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm"><strong>Renter:</strong> {rental.renter_name}</p>
              <p className="text-sm"><strong>Date:</strong> {format(parseISO(rental.rental_start_date), 'MMM d, yyyy')}</p>
              {rental.dresses?.dress_owner && (
                <p className="text-sm"><strong>Owner:</strong> {rental.dresses.dress_owner}</p>
              )}
              <p className="text-sm"><strong>Revenue:</strong> <span className="text-green-600 font-medium">${rental.dresses?.rent_price || 0}</span></p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CompletedRentals;
