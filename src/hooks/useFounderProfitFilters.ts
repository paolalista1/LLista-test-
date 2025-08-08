
import { useMemo } from 'react';
import { startOfMonth, endOfMonth, subMonths, isWithinInterval, parseISO } from 'date-fns';

type DateFilter = 'all' | 'this-month' | 'last-month' | 'custom';

interface UseFounderProfitFiltersProps {
  dateFilter: DateFilter;
  customDateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  founderProfits: any[];
  rentals: any[];
}

export const useFounderProfitFilters = ({
  dateFilter,
  customDateRange,
  founderProfits,
  rentals
}: UseFounderProfitFiltersProps) => {
  return useMemo(() => {
    if (dateFilter === 'all') {
      return { founderProfits, rentals };
    }

    const now = new Date();
    let dateRange;

    if (dateFilter === 'this-month') {
      dateRange = {
        start: startOfMonth(now),
        end: endOfMonth(now)
      };
    } else if (dateFilter === 'last-month') {
      const lastMonth = subMonths(now, 1);
      dateRange = {
        start: startOfMonth(lastMonth),
        end: endOfMonth(lastMonth)
      };
    } else if (dateFilter === 'custom' && customDateRange.from && customDateRange.to) {
      dateRange = {
        start: customDateRange.from,
        end: customDateRange.to
      };
    }

    if (!dateRange) return { founderProfits, rentals };

    // Filter founder profits by profit_date
    const filteredFounderProfits = founderProfits.filter(profit => {
      const profitDate = parseISO(profit.profit_date);
      return isWithinInterval(profitDate, dateRange);
    });

    // Filter rentals by rental_start_date
    const filteredRentals = rentals.filter(rental => {
      const rentalDate = parseISO(rental.rental_start_date);
      return isWithinInterval(rentalDate, dateRange);
    });

    return { 
      founderProfits: filteredFounderProfits, 
      rentals: filteredRentals 
    };
  }, [dateFilter, founderProfits, rentals, customDateRange]);
};
