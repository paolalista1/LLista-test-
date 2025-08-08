
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TrendingUp } from 'lucide-react';

interface PaymentOptimizerFormProps {
  newPayment: {
    amount: string;
    receivedBy: 'founder1' | 'founder2';
    renterName: string;
  };
  setNewPayment: (payment: any) => void;
  onAddPayment: () => void;
}

const PaymentOptimizerForm = ({ newPayment, setNewPayment, onAddPayment }: PaymentOptimizerFormProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Payment Distribution Optimizer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="amount">Payment Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={newPayment.amount}
              onChange={(e) => setNewPayment({...newPayment, amount: e.target.value})}
            />
          </div>
          <div>
            <Label htmlFor="renter">Renter Name</Label>
            <Input
              id="renter"
              placeholder="Renter name"
              value={newPayment.renterName}
              onChange={(e) => setNewPayment({...newPayment, renterName: e.target.value})}
            />
          </div>
          <div>
            <Label htmlFor="receiver">Received By</Label>
            <select
              id="receiver"
              className="w-full p-2 border border-gray-300 rounded-md"
              value={newPayment.receivedBy}
              onChange={(e) => setNewPayment({...newPayment, receivedBy: e.target.value as 'founder1' | 'founder2'})}
            >
              <option value="founder1">P</option>
              <option value="founder2">Bean</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button onClick={onAddPayment} className="w-full">
              Add Payment
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PaymentOptimizerForm;
