
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, X } from 'lucide-react';

interface EditProfitFormProps {
  editingProfit: {
    amount: string;
    date: string;
    description: string;
  };
  setEditingProfit: (profit: { amount: string; date: string; description: string }) => void;
  onSave: () => void;
  onCancel: () => void;
}

const EditProfitForm = ({ 
  editingProfit, 
  setEditingProfit, 
  onSave, 
  onCancel 
}: EditProfitFormProps) => {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs">Amount ($)</Label>
          <Input
            type="number"
            step="0.01"
            value={editingProfit.amount}
            onChange={(e) => setEditingProfit({ ...editingProfit, amount: e.target.value })}
            className="text-xs"
          />
        </div>
        <div>
          <Label className="text-xs">Date</Label>
          <Input
            type="date"
            value={editingProfit.date}
            onChange={(e) => setEditingProfit({ ...editingProfit, date: e.target.value })}
            className="text-xs"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button 
          size="sm" 
          onClick={onSave}
          className="text-xs"
        >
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
    </div>
  );
};

export default EditProfitForm;
