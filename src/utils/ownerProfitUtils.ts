
import { supabase } from '@/integrations/supabase/client';

const normalizePaolaName = (name: string): string => {
  if (name === 'P' || name === 'Paola') {
    return 'Paola';
  }
  return name;
};

export const updateOwnerProfitInDatabase = async (
  profitId: string,
  amount: string
) => {
  console.log('Updating owner profit:', { profitId, amount });
  
  const { error } = await supabase
    .from('founder_profits')
    .update({
      profit_amount: parseFloat(amount)
    })
    .eq('id', profitId);

  if (error) {
    console.error('Error updating owner profit:', error);
    throw error;
  }

  console.log('Successfully updated owner profit');
};

export const getOwnerProfitAmount = (rentalId: string, ownerRentals: any[]) => {
  const ownerRental = ownerRentals.find(rental => rental.id === rentalId);
  const price = ownerRental ? (ownerRental.dresses?.price || ownerRental.dresses?.rent_price || 0) : 0;
  return price * 0.7;
};

export const hasOwnerProfit = (rentalId: string, ownerRentals: any[]) => {
  return ownerRentals.some(rental => rental.id === rentalId);
};

export const isOwnerPaola = (ownerName: string): boolean => {
  const normalizedName = normalizePaolaName(ownerName);
  return normalizedName === 'Paola';
};
