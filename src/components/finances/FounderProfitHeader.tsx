
import React from 'react';
import ConsolidationButton from './ConsolidationButton';

interface FounderProfitHeaderProps {
  children: React.ReactNode;
}

const FounderProfitHeader = ({ children }: FounderProfitHeaderProps) => {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-slate-900">Founder Profit Tracking</h2>
      
      <div className="flex items-center gap-4">
        <ConsolidationButton />
        {children}
      </div>
    </div>
  );
};

export default FounderProfitHeader;
