
import React from 'react';
import { format } from 'date-fns';

type DateFilter = 'all' | 'this-month' | 'last-month' | 'custom';

interface FounderProfitDebugProps {
  filteredRentals: any[];
  totalRentals: number;
  beanOwnerRentals: any[];
  dateFilter: DateFilter;
  customDateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
}

const FounderProfitDebug = ({
  filteredRentals,
  totalRentals,
  beanOwnerRentals,
  dateFilter,
  customDateRange
}: FounderProfitDebugProps) => {
  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-sm font-medium mb-2">Debug Info:</h3>
      <div className="text-xs text-gray-600 space-y-1">
        <div>Total rentals: {filteredRentals.length} (filtered from {totalRentals})</div>
        <div>Bean owner rentals found: {beanOwnerRentals.length}</div>
        <div>All dress owners: {filteredRentals.map(r => r.dresses?.owner_name).filter(Boolean).join(', ')}</div>
        <div>Current filter: {dateFilter}</div>
        {dateFilter === 'custom' && customDateRange.from && customDateRange.to && (
          <div>Custom range: {format(customDateRange.from, 'PPP')} - {format(customDateRange.to, 'PPP')}</div>
        )}
      </div>
    </div>
  );
};

export default FounderProfitDebug;
