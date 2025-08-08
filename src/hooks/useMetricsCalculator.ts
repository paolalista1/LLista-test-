
import { useMemo } from 'react';
import { startOfMonth, endOfMonth, subMonths, startOfWeek, isWithinInterval, parseISO, format } from 'date-fns';

type DateFilter = 'all' | 'this-week' | 'this-month' | 'last-month' | 'custom';

// Legacy adjustments
const LEGACY_GROSS_REVENUE = 10000; // May 31, 2025

interface UseMetricsCalculatorProps {
  dateFilter: DateFilter;
  customDateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  rentals: any[];
  founderProfits: any[];
  totalRevenue: number;
}

export const useMetricsCalculator = ({
  dateFilter,
  customDateRange,
  rentals,
  founderProfits,
  totalRevenue
}: UseMetricsCalculatorProps) => {
  return useMemo(() => {
    console.log('MetricsCalculator - founderProfits passed in:', founderProfits);
    
    if (dateFilter === 'all') {
      // For "all time", the totalRevenue already includes the legacy amount, so don't add it again
      const currentFounderProfits = founderProfits.reduce((sum, profit) => {
        return sum + (Number(profit.profit_amount) || 0);
      }, 0);
      
      console.log('MetricsCalculator - current founder profits total:', currentFounderProfits);
      
      return {
        totalRevenue: totalRevenue, // Remove the double addition of LEGACY_GROSS_REVENUE
        companyRevenue: currentFounderProfits, // Just the current founder profits, no legacy
        dateLabel: 'All time'
      };
    }

    const now = new Date();
    let dateRange;
    let label = '';

    if (dateFilter === 'this-week') {
      dateRange = {
        start: startOfWeek(now),
        end: now
      };
      label = 'This week';
    } else if (dateFilter === 'this-month') {
      dateRange = {
        start: startOfMonth(now),
        end: endOfMonth(now)
      };
      label = 'This month';
    } else if (dateFilter === 'last-month') {
      const lastMonth = subMonths(now, 1);
      dateRange = {
        start: startOfMonth(lastMonth),
        end: endOfMonth(lastMonth)
      };
      label = 'Last month';
    } else if (dateFilter === 'custom' && customDateRange.from && customDateRange.to) {
      dateRange = {
        start: customDateRange.from,
        end: customDateRange.to
      };
      label = `${format(customDateRange.from, 'MMM d')} - ${format(customDateRange.to, 'MMM d, yyyy')}`;
    }

    if (!dateRange) {
      // Fallback to "all time"
      const currentFounderProfits = founderProfits.reduce((sum, profit) => {
        return sum + (Number(profit.profit_amount) || 0);
      }, 0);
      
      return {
        totalRevenue: totalRevenue, // Remove the double addition here too
        companyRevenue: currentFounderProfits,
        dateLabel: 'All time'
      };
    }

    // Filter rentals by rental_start_date
    const filteredRentals = rentals.filter(rental => {
      const rentalDate = parseISO(rental.rental_start_date);
      return isWithinInterval(rentalDate, dateRange);
    });

    // Calculate filtered totals from rentals
    const filteredTotalRevenue = filteredRentals.reduce((sum, rental) => {
      return sum + (rental.dresses?.price || 0);
    }, 0);

    // Filter founder profits by profit_date for company revenue
    const filteredFounderProfits = founderProfits.filter(profit => {
      const profitDate = parseISO(profit.profit_date);
      return isWithinInterval(profitDate, dateRange);
    });

    const filteredCompanyRevenue = filteredFounderProfits.reduce((sum, profit) => {
      return sum + (Number(profit.profit_amount) || 0);
    }, 0);

    return {
      totalRevenue: filteredTotalRevenue,
      companyRevenue: filteredCompanyRevenue,
      dateLabel: label
    };
  }, [dateFilter, customDateRange, rentals, totalRevenue, founderProfits]);
};
