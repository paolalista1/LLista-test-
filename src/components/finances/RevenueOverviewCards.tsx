
import React from 'react';
import MetricsCards from './MetricsCards';

interface RevenueOverviewCardsProps {
  totalRevenue: number;
  companyRevenue: number;
  monthlyRevenue: number;
  weeklyRevenue: number;
  rentals: any[];
}

const RevenueOverviewCards = (props: RevenueOverviewCardsProps) => {
  return <MetricsCards {...props} />;
};

export default RevenueOverviewCards;
