
import { useMemo } from 'react';

interface UseFounderMetricsCalculatorProps {
  filteredFounderProfits: any[];
  filteredRentals: any[];
  founderName: string;
}

const normalizePaolaName = (name: string): string => {
  if (name === 'P' || name === 'Paola') {
    return 'Paola';
  }
  return name;
};

export const useFounderMetricsCalculator = ({
  filteredFounderProfits,
  filteredRentals,
  founderName
}: UseFounderMetricsCalculatorProps) => {
  return useMemo(() => {
    // Normalize the founder name for consistent comparison
    const normalizedFounderName = normalizePaolaName(founderName);
    
    // Filter payments for the specific founder
    const founderPayments = filteredFounderProfits.filter(p => {
      const normalizedProfitName = normalizePaolaName(p.founder_name);
      return normalizedProfitName === normalizedFounderName;
    });
    
    const founderProfit = founderPayments.reduce((sum, profit) => {
      return sum + (parseFloat(profit.profit_amount) || 0);
    }, 0);

    // Filter owner rentals for the specific founder
    const ownerRentals = filteredRentals.filter(r => {
      const ownerName = r.dresses?.owner_name || r.dresses?.dress_owner;
      const isPaidOwner = r.paid_owner;
      
      if (!ownerName || !isPaidOwner) return false;
      
      const normalizedOwnerName = normalizePaolaName(ownerName);
      return normalizedOwnerName === normalizedFounderName;
    });
    
    const ownerProfit = ownerRentals.reduce((sum, rental) => {
      const dressPrice = rental.dresses?.price || rental.dresses?.rent_price || 0;
      return sum + (dressPrice * 0.7);
    }, 0);

    return {
      totalProfit: founderProfit + ownerProfit,
      founderProfit,
      ownerProfit,
      founderPayments,
      ownerRentals
    };
  }, [filteredFounderProfits, filteredRentals, founderName]);
};
