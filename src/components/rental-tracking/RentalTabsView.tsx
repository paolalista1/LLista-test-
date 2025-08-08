
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { RentalWithDressName } from '@/hooks/useRentals';
import RentalTracker from './RentalTracker';
import CompletedRentalCard from './CompletedRentalCard';

interface RentalTabsViewProps {
  activeRentals: RentalWithDressName[];
  completedRentals: RentalWithDressName[];
  onUpdate: () => void;
}

const RentalTabsView: React.FC<RentalTabsViewProps> = ({
  activeRentals,
  completedRentals,
  onUpdate
}) => {
  return (
    <Tabs defaultValue="active" className="space-y-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="active">Active Rentals ({activeRentals.length})</TabsTrigger>
        <TabsTrigger value="completed">Completed ({completedRentals.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="active" className="space-y-4">
        {activeRentals.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-500">No active rentals. Create one to get started!</p>
            </CardContent>
          </Card>
        ) : (
          activeRentals.map(rental => (
            <RentalTracker key={rental.id} rental={rental} onUpdate={onUpdate} />
          ))
        )}
      </TabsContent>

      <TabsContent value="completed" className="space-y-4">
        {completedRentals.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-500">No completed rentals yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedRentals.map(rental => (
              <CompletedRentalCard key={rental.id} rental={rental} />
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
};

export default RentalTabsView;
