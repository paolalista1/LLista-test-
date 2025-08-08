
import React, { useState } from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import DateFilterControls from './DateFilterControls';
import RevenueCard from './RevenueCard';
import { useMetricsCalculator } from '@/hooks/useMetricsCalculator';

interface MetricsCardsProps {
  totalRevenue: number;
  companyRevenue: number;
  monthlyRevenue: number;
  weeklyRevenue: number;
  rentals: any[];
  founderProfits?: any[];
}

type DateFilter = 'all' | 'this-week' | 'this-month' | 'last-month' | 'custom';

const MetricsCards = ({
  totalRevenue,
  companyRevenue,
  monthlyRevenue,
  weeklyRevenue,
  rentals,
  founderProfits = [],
}: MetricsCardsProps) => {
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const [customDateRange, setCustomDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  const filteredMetrics = useMetricsCalculator({
    dateFilter,
    customDateRange,
    rentals,
    founderProfits,
    totalRevenue
  });

  return (
    <div className="space-y-4">
      <DateFilterControls
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        customDateRange={customDateRange}
        setCustomDateRange={setCustomDateRange}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RevenueCard
          title="Total Revenue"
          amount={filteredMetrics.totalRevenue}
          description={filteredMetrics.dateLabel}
          icon={DollarSign}
        />

        <RevenueCard
          title="Company Share"
          amount={filteredMetrics.companyRevenue}
          description={`Current founder profits (${filteredMetrics.dateLabel})`}
          icon={TrendingUp}
          iconColor="text-green-600"
          amountColor="text-green-600"
        />
      </div>
    </div>
  );
};

export default MetricsCards;
