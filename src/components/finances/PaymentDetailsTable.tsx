
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useQueryClient } from '@tanstack/react-query';
import EditableOwnerProfit from './EditableOwnerProfit';
import { getOwnerProfitAmount, hasOwnerProfit } from '@/utils/ownerProfitUtils';
import { format } from 'date-fns';

interface PaymentDetailsTableProps {
  payments: any[];
  ownerRentals: any[];
  founderName: string;
  rentalIdMap: Record<string, number>;
  onUpdate: () => void;
}

const PaymentDetailsTable = ({ payments, ownerRentals, founderName, rentalIdMap, onUpdate }: PaymentDetailsTableProps) => {
  const queryClient = useQueryClient();

  // Get rental-based founder profits (15% entries)
  const rentalBasedProfits = payments.filter(payment => payment.rental_id);

  // Get owner-only profits (entries with null rental_id)
  const ownerOnlyProfits = payments.filter(payment => !payment.rental_id);

  // Sort by date (newest first)
  const sortedRentalProfits = rentalBasedProfits.sort((a, b) => 
    new Date(b.profit_date).getTime() - new Date(a.profit_date).getTime()
  );

  const sortedOwnerProfits = ownerOnlyProfits.sort((a, b) => 
    new Date(b.profit_date).getTime() - new Date(a.profit_date).getTime()
  );

  const handleOwnerProfitUpdate = () => {
    queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
    queryClient.invalidateQueries({ queryKey: ['finances'] });
    onUpdate();
  };

  // Format date with proper timezone handling
  const formatProfitDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    return format(localDate, 'MMM dd, yyyy');
  };

  // Format date with proper timezone handling for rental profits
  const formatRentalDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    return format(localDate, 'MMM dd, yyyy');
  };

  return (
    <div className="mt-4 border-t pt-4">
      <h4 className="text-sm font-medium mb-3">Payment Details</h4>
      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Founder Share (15%)</TableHead>
            <TableHead>Owner Profits</TableHead>
            <TableHead>Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Rental-based profits */}
          {sortedRentalProfits.map((profit) => {
            const rentalId = profit.rental_id;
            const founderAmount = parseFloat(profit.profit_amount);
            const ownerProfitAmount = getOwnerProfitAmount(rentalId, ownerRentals);
            const hasOwner = hasOwnerProfit(rentalId, ownerRentals);
            const totalAmount = founderAmount + ownerProfitAmount;

            return (
              <TableRow key={profit.id}>
                <TableCell>{formatRentalDate(profit.profit_date)}</TableCell>
                <TableCell className="font-medium">#{rentalIdMap[rentalId]}</TableCell>
                <TableCell className="font-medium text-green-600">${founderAmount.toFixed(2)}</TableCell>
                <TableCell>
                  {hasOwner ? (
                    <span className="font-medium text-blue-600">${ownerProfitAmount.toFixed(2)}</span>
                  ) : (
                    <span className="text-gray-400 text-xs">$0.00</span>
                  )}
                </TableCell>
                <TableCell className="font-bold">${totalAmount.toFixed(2)}</TableCell>
              </TableRow>
            );
          })}

          {/* Owner-only profits (separate entries) */}
          {sortedOwnerProfits.map((profit) => (
            <TableRow key={profit.id}>
              <TableCell>{formatProfitDate(profit.profit_date)}</TableCell>
              <TableCell className="font-medium text-blue-600">Owner Profit</TableCell>
              <TableCell className="text-gray-400 text-xs">$0.00</TableCell>
              <TableCell>
                <EditableOwnerProfit
                  profitId={profit.id}
                  amount={parseFloat(profit.profit_amount)}
                  onUpdate={handleOwnerProfitUpdate}
                />
              </TableCell>
              <TableCell className="font-bold">${parseFloat(profit.profit_amount).toFixed(2)}</TableCell>
            </TableRow>
          ))}

          {sortedRentalProfits.length === 0 && sortedOwnerProfits.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">
                No profits recorded yet
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default PaymentDetailsTable;
