
import { useMemo } from 'react';
import { useFinancialData } from '@/hooks/useFinancialData';
import { useOptimizedMetrics } from '@/hooks/useOptimizedMetrics';

export const useFinancesState = () => {
  const { data, isLoading, error } = useFinancialData();
  
  // Safely extract data with proper typing
  const rentals = data?.rentals || [];
  const founderProfits = data?.founderProfits || [];
  
  const metrics = useOptimizedMetrics({ rentals, founderProfits });
  
  // Create rental ID mapping efficiently
  const rentalIdMap = useMemo(() => {
    const sortedRentals = [...rentals].sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    return sortedRentals.reduce((acc, rental, index) => {
      acc[rental.id] = sortedRentals.length - index;
      return acc;
    }, {} as Record<string, number>);
  }, [rentals]);

  return {
    rentals,
    founderProfits,
    metrics,
    rentalIdMap,
    isLoading,
    error
  };
};
