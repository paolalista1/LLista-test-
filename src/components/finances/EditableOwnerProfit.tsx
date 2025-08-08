
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Edit, Save, X } from 'lucide-react';
import { updateOwnerProfitInDatabase } from '@/utils/ownerProfitUtils';

interface EditableOwnerProfitProps {
  profitId: string;
  amount: number;
  onUpdate: () => void;
}

const EditableOwnerProfit = ({ profitId, amount, onUpdate }: EditableOwnerProfitProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editAmount, setEditAmount] = useState(amount.toString());

  const handleSave = async () => {
    try {
      await updateOwnerProfitInDatabase(profitId, editAmount);
      setIsEditing(false);
      onUpdate();
    } catch (error) {
      console.error('Error updating owner profit:', error);
    }
  };

  const handleCancel = () => {
    setEditAmount(amount.toString());
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="flex gap-1 items-center">
        <Input
          type="number"
          step="0.01"
          value={editAmount}
          onChange={(e) => setEditAmount(e.target.value)}
          className="w-20 h-6 text-xs"
        />
        <Button
          size="sm"
          onClick={handleSave}
          className="h-6 w-6 p-0"
        >
          <Save className="h-3 w-3" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleCancel}
          className="h-6 w-6 p-0"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-1 items-center">
      <span className="font-medium text-blue-600">${amount.toFixed(2)}</span>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setIsEditing(true)}
        className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600"
      >
        <Edit className="h-3 w-3" />
      </Button>
    </div>
  );
};

export default EditableOwnerProfit;
