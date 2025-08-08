
import React, { useState } from 'react';
import { useRentals } from '@/hooks/useRentals';
import { useRentalFilters } from '@/hooks/useRentalFilters';
import RentalPageHeader from '@/components/rental-tracking/RentalPageHeader';
import RentalTabsView from '@/components/rental-tracking/RentalTabsView';
import CreateRentalDialog from '@/components/rental-tracking/CreateRentalDialog';
import CompletionStats from '@/components/rental-tracking/CompletionStats';

const RentalTracking = () => {
  const { data: rentals = [], isLoading, refetch } = useRentals();
  const { activeRentals, completedRentals } = useRentalFilters(rentals);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreateRental = () => setIsCreateDialogOpen(true);
  
  const handleCreateSuccess = () => {
    refetch();
    setIsCreateDialogOpen(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full text-base">
        <p>Loading rentals...</p>
      </div>
    );
  }

  return (
    <div className="w-full py-10 px-8 text-base">
      <RentalPageHeader 
        onCreateRental={handleCreateRental} 
      />
      
      <CompletionStats rentals={rentals} />

      <RentalTabsView
        activeRentals={activeRentals}
        completedRentals={completedRentals}
        onUpdate={refetch}
      />

      <CreateRentalDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
};

export default RentalTracking;
