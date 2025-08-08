
import { useMemo } from 'react';
import { RentalWithDressName } from './useRentals';

export const useRentalFilters = (rentals: RentalWithDressName[]) => {
  const activeRentals = useMemo(
    () => rentals.filter(rental => rental.status !== 'completed'),
    [rentals]
  );

  const completedRentals = useMemo(
    () => rentals.filter(rental => rental.status === 'completed'),
    [rentals]
  );

  return {
    activeRentals,
    completedRentals,
    totalRentals: rentals.length
  };
};
