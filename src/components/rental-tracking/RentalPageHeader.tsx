
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, AlertTriangle } from 'lucide-react';

interface RentalPageHeaderProps {
  onCreateRental: () => void;
  onOpenWatchlist?: () => void;
}

const RentalPageHeader: React.FC<RentalPageHeaderProps> = ({ onCreateRental, onOpenWatchlist }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold text-slate-900">Rental Tracking</h1>
      <div className="flex gap-2">
        {onOpenWatchlist && (
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onOpenWatchlist}
            className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
            title="Customer Intel"
          >
            <AlertTriangle className="h-4 w-4" />
          </Button>
        )}
        <Button onClick={onCreateRental}>
          <Plus className="mr-2 h-4 w-4" />
          New Rental
        </Button>
      </div>
    </div>
  );
};

export default RentalPageHeader;
