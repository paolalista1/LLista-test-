
import React from 'react';
import { useFinancesState } from '@/hooks/useFinancesState';
import FinancesHeader from '@/components/finances/FinancesHeader';
import FinancesContent from '@/components/finances/FinancesContent';

const Finances = () => {
  const {
    rentals,
    founderProfits,
    metrics,
    rentalIdMap,
    isLoading,
    error
  } = useFinancesState();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>Loading financial data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>Error loading financial data. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-full py-10 space-y-8">
      <FinancesHeader />

      <FinancesContent
        metrics={metrics}
        founderProfits={founderProfits}
        rentals={rentals}
        rentalIdMap={rentalIdMap}
      />
    </div>
  );
};

export default Finances;
