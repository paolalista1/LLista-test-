
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface RevenueCardProps {
  title: string;
  amount: number;
  description: string;
  icon: LucideIcon;
  iconColor?: string;
  amountColor?: string;
}

const RevenueCard = ({ 
  title, 
  amount, 
  description, 
  icon: Icon, 
  iconColor = "text-muted-foreground",
  amountColor = ""
}: RevenueCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${amountColor}`}>${amount.toFixed(2)}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default RevenueCard;
