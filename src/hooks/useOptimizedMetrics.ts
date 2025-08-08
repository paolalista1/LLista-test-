
import { useMemo } from 'react';
import { startOfMonth, startOfWeek } from 'date-fns';

interface UseOptimizedMetricsProps {
  rentals: any[];
  founderProfits: any[];
}

const normalizePaolaName = (name: string): string => {
  if (name === 'P' || name === 'Paola') {
    return 'Paola';
  }
  return name;
};

export const useOptimizedMetrics = ({ rentals, founderProfits }: UseOptimizedMetricsProps) => {
  return useMemo(() => {
    // Pre-calculate commonly used values
    const now = new Date();
    const monthStart = startOfMonth(now);
    const weekStart = startOfWeek(now);
    
    // Calculate all metrics in one pass
    let totalRevenue = 0;
    let monthlyRevenue = 0;
    let weeklyRevenue = 0;
    
    for (const rental of rentals) {
      const price = rental.dresses?.price || rental.dresses?.rent_price || 0;
      totalRevenue += price;
      
      const rentalDate = new Date(rental.rental_start_date);
      if (rentalDate >= monthStart && rental.paid_company) {
        monthlyRevenue += price * 0.3;
      }
      if (rentalDate >= weekStart && rental.paid_company) {
        weeklyRevenue += price * 0.3;
      }
    }
    
    // Calculate company revenue from founder profits
    const companyRevenue = founderProfits.reduce((sum, profit) => {
      return sum + (Number(profit.profit_amount) || 0);
    }, 0);
    
    const ownerRevenue = totalRevenue * 0.7;
    
    // Calculate founder metrics efficiently with name normalization
    const paolaProfit = founderProfits
      .filter(p => {
        const normalizedName = normalizePaolaName(p.founder_name);
        return normalizedName === 'Paola';
      })
      .reduce((sum, profit) => sum + (Number(profit.profit_amount) || 0), 0);
    
    const beanProfit = founderProfits
      .filter(p => p.founder_name === 'Bean')
      .reduce((sum, profit) => sum + (Number(profit.profit_amount) || 0), 0);
    
    // Calculate owner profits for each founder with name normalization
    const paolaOwnerRentals = rentals.filter(r => {
      const ownerName = r.dresses?.owner_name || r.dresses?.dress_owner;
      if (!ownerName || !r.paid_owner) return false;
      
      const normalizedOwnerName = normalizePaolaName(ownerName);
      return normalizedOwnerName === 'Paola';
    });
    
    const beanOwnerRentals = rentals.filter(r => {
      const ownerName = r.dresses?.owner_name || r.dresses?.dress_owner;
      if (!ownerName || !r.paid_owner) return false;
      
      const normalizedOwnerName = ownerName.toLowerCase().trim();
      return normalizedOwnerName === 'bean';
    });
    
    const paolaOwnerProfit = paolaOwnerRentals.reduce((sum, rental) => {
      const price = rental.dresses?.price || rental.dresses?.rent_price || 0;
      return sum + (price * 0.7);
    }, 0);
    
    const beanOwnerProfit = beanOwnerRentals.reduce((sum, rental) => {
      const price = rental.dresses?.price || rental.dresses?.rent_price || 0;
      return sum + (price * 0.7);
    }, 0);
    
    return {
      totalRevenue: totalRevenue + 10000, // Include legacy amount
      companyRevenue,
      ownerRevenue,
      monthlyRevenue,
      weeklyRevenue,
      paolaMetrics: {
        totalProfit: paolaProfit + paolaOwnerProfit,
        founderProfit: paolaProfit,
        ownerProfit: paolaOwnerProfit
      },
      beanMetrics: {
        totalProfit: beanProfit + beanOwnerProfit,
        founderProfit: beanProfit,
        ownerProfit: beanOwnerProfit
      }
    };
  }, [rentals, founderProfits]);
};
