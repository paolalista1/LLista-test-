
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, AlertTriangle } from 'lucide-react';

interface RentalRequestsHeaderProps {
  totalRequests: number;
  onOpenWatchlist?: () => void;
}

const RentalRequestsHeader: React.FC<RentalRequestsHeaderProps> = ({ 
  totalRequests, 
  onOpenWatchlist 
}) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-3xl font-bold">Rental Requests</h1>
        <p className="text-slate-600 mt-1">
          {totalRequests} total request{totalRequests !== 1 ? 's' : ''}
        </p>
      </div>
      <div className="flex gap-3">
        {onOpenWatchlist && (
          <Button 
            onClick={onOpenWatchlist}
            variant="outline"
            className="flex items-center gap-2"
          >
            <AlertTriangle className="h-4 w-4" />
            Customer Intel
          </Button>
        )}
      </div>
    </div>
  );
};

export default RentalRequestsHeader;
