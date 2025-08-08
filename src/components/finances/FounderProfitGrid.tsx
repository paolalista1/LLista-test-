
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import FounderMetricsDisplay from './FounderMetricsDisplay';
import PaymentDetailsTable from './PaymentDetailsTable';

interface FounderMetrics {
  totalProfit: number;
  founderProfit: number;
  ownerProfit: number;
}

interface FounderProfitGridProps {
  paolaMetrics: FounderMetrics;
  beanMetrics: FounderMetrics;
  pPayments: any[];
  beanPayments: any[];
  pOwnerRentals: any[];
  beanOwnerRentals: any[];
  rentalIdMap: Record<string, number>;
  onUpdate: () => void;
}

const FounderProfitGrid = ({
  paolaMetrics,
  beanMetrics,
  pPayments,
  beanPayments,
  pOwnerRentals,
  beanOwnerRentals,
  rentalIdMap,
  onUpdate
}: FounderProfitGridProps) => {
  const [showPDetails, setShowPDetails] = useState(false);
  const [showBeanDetails, setShowBeanDetails] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* P's Profits */}
      <div className="space-y-4">
        <FounderMetricsDisplay 
          founderName="P" 
          metrics={paolaMetrics} 
          color="purple" 
        />
        <button
          onClick={() => setShowPDetails(!showPDetails)}
          className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 transition-colors"
        >
          View Details
          {showPDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {showPDetails && (
          <PaymentDetailsTable 
            payments={pPayments}
            ownerRentals={pOwnerRentals}
            founderName="P"
            rentalIdMap={rentalIdMap}
            onUpdate={onUpdate}
          />
        )}
      </div>

      {/* Bean's Profits */}
      <div className="space-y-4">
        <FounderMetricsDisplay 
          founderName="Bean" 
          metrics={beanMetrics} 
          color="blue" 
        />
        <button
          onClick={() => setShowBeanDetails(!showBeanDetails)}
          className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
        >
          View Details
          {showBeanDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {showBeanDetails && (
          <PaymentDetailsTable 
            payments={beanPayments}
            ownerRentals={beanOwnerRentals}
            founderName="Bean"
            rentalIdMap={rentalIdMap}
            onUpdate={onUpdate}
          />
        )}
      </div>
    </div>
  );
};

export default FounderProfitGrid;
