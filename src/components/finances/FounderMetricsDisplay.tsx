
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';

interface FounderMetrics {
  totalProfit: number;
  founderProfit: number;
  ownerProfit: number;
}

interface FounderMetricsDisplayProps {
  founderName: string;
  metrics: FounderMetrics;
  color: 'purple' | 'blue';
}

const FounderMetricsDisplay = ({ founderName, metrics, color }: FounderMetricsDisplayProps) => {
  // Use Prussian blue for both founders
  const prussianBlueStyles = {
    title: 'text-[#003153]',
    icon: 'text-[#003153]',
    amount: 'text-[#003153]',
    bg: 'bg-[#003153]/10',
    text: 'text-[#003153]'
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={`text-lg font-semibold ${prussianBlueStyles.title}`}>
          {founderName}'s Total Profit
        </CardTitle>
        <DollarSign className={`h-5 w-5 ${prussianBlueStyles.icon}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-3xl font-bold ${prussianBlueStyles.amount}`}>
          ${metrics.totalProfit.toFixed(2)}
        </div>
        <p className="text-sm text-muted-foreground mb-2">All time earnings</p>
        
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className={`${prussianBlueStyles.bg} p-2 rounded`}>
            <span className={`${prussianBlueStyles.text} font-medium`}>Founder Share</span>
            <div className="font-bold">${metrics.founderProfit.toFixed(2)}</div>
          </div>
          <div className={`${prussianBlueStyles.bg} p-2 rounded`}>
            <span className={`${prussianBlueStyles.text} font-medium`}>Dress Owner</span>
            <div className="font-bold">${metrics.ownerProfit.toFixed(2)}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FounderMetricsDisplay;
