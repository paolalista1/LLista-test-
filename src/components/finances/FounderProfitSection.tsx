
import React, { useState } from 'react';
import { useFounderProfitFilters } from '@/hooks/useFounderProfitFilters';
import { useFounderMetricsCalculator } from '@/hooks/useFounderMetricsCalculator';
import FounderProfitHeader from './FounderProfitHeader';
import FounderProfitFilters from './FounderProfitFilters';
import FounderProfitGrid from './FounderProfitGrid';
import FounderProfitDebug from './FounderProfitDebug';

interface FounderProfitSectionProps {
  paolaMetrics: {
    totalProfit: number;
    founderProfit: number;
    ownerProfit: number;
  };
  beanMetrics: {
    totalProfit: number;
    founderProfit: number;
    ownerProfit: number;
  };
  founderProfits: any[];
  rentals: any[];
  rentalIdMap: Record<string, number>;
}

type DateFilter = 'all' | 'this-month' | 'last-month' | 'custom';

const FounderProfitSection = ({ paolaMetrics, beanMetrics, founderProfits, rentals, rentalIdMap }: FounderProfitSectionProps) => {
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const [customDateRange, setCustomDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  // Filter data based on selected date range
  const filteredData = useFounderProfitFilters({
    dateFilter,
    customDateRange,
    founderProfits,
    rentals
  });

  // Calculate filtered metrics for each founder
  const paolaCalculations = useFounderMetricsCalculator({
    filteredFounderProfits: filteredData.founderProfits,
    filteredRentals: filteredData.rentals,
    founderName: 'P'
  });

  const beanCalculations = useFounderMetricsCalculator({
    filteredFounderProfits: filteredData.founderProfits,
    filteredRentals: filteredData.rentals,
    founderName: 'Bean'
  });

  const handleUpdate = () => {
    // This will trigger a re-fetch of data
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      <FounderProfitHeader>
        <FounderProfitFilters
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          customDateRange={customDateRange}
          setCustomDateRange={setCustomDateRange}
        />
      </FounderProfitHeader>
      
      <FounderProfitGrid
        paolaMetrics={paolaCalculations}
        beanMetrics={beanCalculations}
        pPayments={paolaCalculations.founderPayments}
        beanPayments={beanCalculations.founderPayments}
        pOwnerRentals={paolaCalculations.ownerRentals}
        beanOwnerRentals={beanCalculations.ownerRentals}
        rentalIdMap={rentalIdMap}
        onUpdate={handleUpdate}
      />
      
      <FounderProfitDebug
        filteredRentals={filteredData.rentals}
        totalRentals={rentals.length}
        beanOwnerRentals={beanCalculations.ownerRentals}
        dateFilter={dateFilter}
        customDateRange={customDateRange}
      />
    </div>
  );
};

export default FounderProfitSection;
