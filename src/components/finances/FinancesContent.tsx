
import React, { useState } from 'react';
import MetricsCards from './MetricsCards';
import PaymentOptimizer from './PaymentOptimizer';
import RentalRevenueTable from './RentalRevenueTable';
import FounderProfitSection from './FounderProfitSection';
import HistoricalProfitImport from './HistoricalProfitImport';

interface FinancesContentProps {
  metrics: {
    totalRevenue: number;
    companyRevenue: number;
    ownerRevenue: number;
    monthlyRevenue: number;
    weeklyRevenue: number;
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
  };
  founderProfits: any[];
  rentals: any[];
  rentalIdMap: Record<string, number>;
}

const FinancesContent = ({
  metrics,
  founderProfits,
  rentals,
  rentalIdMap,
}: FinancesContentProps) => {
  const [showHistoricalImport, setShowHistoricalImport] = useState(true);

  const handleHistoricalUpdate = () => {
    setShowHistoricalImport(false);
    window.location.reload();
  };

  const hasExistingProfits = founderProfits.length > 0;

  return (
    <div className="space-y-8">
      <MetricsCards 
        totalRevenue={metrics.totalRevenue}
        companyRevenue={metrics.companyRevenue}
        monthlyRevenue={metrics.monthlyRevenue}
        weeklyRevenue={metrics.weeklyRevenue}
        rentals={rentals} 
        founderProfits={founderProfits} 
      />

      {!hasExistingProfits && showHistoricalImport && (
        <HistoricalProfitImport onUpdate={handleHistoricalUpdate} />
      )}

      <div className="space-y-6">
        <PaymentOptimizer />
        <RentalRevenueTable rentals={rentals} rentalIdMap={rentalIdMap} />
      </div>

      <FounderProfitSection 
        paolaMetrics={metrics.paolaMetrics}
        beanMetrics={metrics.beanMetrics}
        founderProfits={founderProfits}
        rentals={rentals}
        rentalIdMap={rentalIdMap}
      />
    </div>
  );
};

export default FinancesContent;
