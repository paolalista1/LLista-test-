
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Save, X } from 'lucide-react';

interface AddProfitFormProps {
  founderName: string;
  newProfit: {
    amount: string;
    date: string;
    description: string;
  };
  setNewProfit: (profit: { amount: string; date: string; description: string }) => void;
  onAddProfit: () => void;
  onCancel: () => void;
}

const AddProfitForm = ({ 
  founderName, 
  newProfit, 
  setNewProfit, 
  onAddProfit, 
  onCancel 
}: AddProfitFormProps) => {
  return (
    <Card className="border-dashed">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Add Manual Profit Entry</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="amount" className="text-xs">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={newProfit.amount}
              onChange={(e) => setNewProfit({ ...newProfit, amount: e.target.value })}
              className="text-xs"
              required
            />
          </div>
          <div>
            <Label htmlFor="date" className="text-xs">Date</Label>
            <Input
              id="date"
              type="date"
              value={newProfit.date}
              onChange={(e) => setNewProfit({ ...newProfit, date: e.target.value })}
              className="text-xs"
              required
            />
          </div>
        </div>
        <div>
          <Label htmlFor="description" className="text-xs">Description (optional)</Label>
          <Input
            id="description"
            placeholder="e.g., Owner profit from dress rental"
            value={newProfit.description}
            onChange={(e) => setNewProfit({ ...newProfit, description: e.target.value })}
            className="text-xs"
          />
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={onAddProfit} className="text-xs">
            <Save className="h-3 w-3 mr-1" />
            Save
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={onCancel}
            className="text-xs"
          >
            <X className="h-3 w-3 mr-1" />
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AddProfitForm;
