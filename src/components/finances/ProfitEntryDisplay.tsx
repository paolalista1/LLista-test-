
import React from 'react';
import { Button } from '@/components/ui/button';
import { Edit, X } from 'lucide-react';

interface ProfitEntryDisplayProps {
  profit: any;
  onEdit: () => void;
  onDelete: () => void;
}

const ProfitEntryDisplay = ({ profit, onEdit, onDelete }: ProfitEntryDisplayProps) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <div className="font-medium text-sm">${parseFloat(profit.profit_amount).toFixed(2)}</div>
        <div className="text-xs text-gray-500">{profit.profit_date}</div>
        <div className="text-xs text-gray-400">
          {profit.rental_id ? 'From rental' : 'Manual entry'}
        </div>
      </div>
      <div className="flex gap-1">
        <Button
          size="sm"
          variant="ghost"
          onClick={onEdit}
          className="text-xs h-6 w-6 p-0"
        >
          <Edit className="h-3 w-3" />
        </Button>
        {!profit.rental_id && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onDelete}
            className="text-xs h-6 w-6 p-0 text-red-500 hover:text-red-700"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProfitEntryDisplay;
