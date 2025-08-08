
import React from 'react';
import FounderProfitSection from './FounderProfitSection';

interface FounderProfitCardsProps {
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

const FounderProfitCards = (props: FounderProfitCardsProps) => {
  return <FounderProfitSection {...props} />;
};

export default FounderProfitCards;
