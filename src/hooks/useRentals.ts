
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Tables } from '@/integrations/supabase/types';

export type RentalWithDressName = Tables<'rentals'> & {
  dresses: { dress_number: string; dress_owner: string | null; rent_price: number | null; color: string | null } | null;
};

const fetchRentalsWithDressName = async (): Promise<RentalWithDressName[]> => {
  const { data, error } = await supabase
    .from('rentals')
    .select(`
      *,
      dresses (dress_number, color, rent_price, dress_owner)
    `)
    .order('rental_start_date', { ascending: true });

  if (error) {
    console.error('Error fetching rentals:', error);
    throw new Error(error.message);
  }
  return (data as RentalWithDressName[]) || [];
};

export const useRentals = () => {
  return useQuery<RentalWithDressName[]>({
    queryKey: ['rentals'],
    queryFn: fetchRentalsWithDressName,
  });
};
