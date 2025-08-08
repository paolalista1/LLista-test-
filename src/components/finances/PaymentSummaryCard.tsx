
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';

interface PaymentEntry {
  id: string;
  amount: number;
  receivedBy: 'founder1' | 'founder2';
  date: string;
  renterName: string;
}

interface DailyPaymentSummary {
  date: string;
  paolaTotal: number;
  beanTotal: number;
  payments: PaymentEntry[];
}

interface PaymentSummaryCardProps {
  summary: DailyPaymentSummary;
  onRemovePayment: (id: string) => void;
}

const PaymentSummaryCard = ({ summary, onRemovePayment }: PaymentSummaryCardProps) => {
  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-lg">
          {format(parseISO(summary.date), 'EEEE, MMMM d, yyyy')}
        </h4>
        <div className="flex gap-4">
          <div className="text-sm">
            <span className="font-medium">Paola:</span> ${summary.paolaTotal.toFixed(2)}
          </div>
          <div className="text-sm">
            <span className="font-medium">Bean:</span> ${summary.beanTotal.toFixed(2)}
          </div>
          <div className="text-sm font-semibold">
            Total: ${(summary.paolaTotal + summary.beanTotal).toFixed(2)}
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {summary.payments.map((payment) => (
          <div key={payment.id} className="flex items-center justify-between p-2 bg-white rounded border">
            <div className="flex items-center gap-2">
              <span className="font-medium">${payment.amount.toFixed(2)}</span>
              <span>from {payment.renterName}</span>
              <Badge variant="outline">
                {payment.receivedBy === 'founder1' ? 'Paola' : 'Bean'}
              </Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onRemovePayment(payment.id)}>
              Remove
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentSummaryCard;
