
import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateRentalFinancials } from '@/utils/rentalFinancials';

interface RentalFinancialDetailsProps {
  dressPrice: number;
}

const RentalFinancialDetails: React.FC<RentalFinancialDetailsProps> = ({ dressPrice }) => {
  const { ownerAmount, companyProfit, founderAmount } = calculateRentalFinancials(dressPrice);

  return (
    <div className="pt-4 border-t">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-gray-600">Dress Price:</span>
            <span className="font-medium">${dressPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Send to Owner (70%):</span>
            <span className="font-medium text-blue-600">${ownerAmount.toFixed(2)}</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-gray-600">Company Profit (30%):</span>
            <span className="font-medium text-green-600">${companyProfit.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">• P gets:</span>
            <span className="text-green-600">${founderAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">• Bean gets:</span>
            <span className="text-green-600">${founderAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end mt-3">
        <Link to="/finances">
          <Button variant="ghost" size="sm" className="hover:bg-blue-50">
            <ExternalLink className="mr-2 h-4 w-4" />
            View Finances
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default RentalFinancialDetails;
