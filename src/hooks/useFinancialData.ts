
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface DressData {
  id: string;
  price: number;
  owner_name: string;
  dress_number: string;
  color: string | null;
  type: string | null;
}

interface RentalData {
  id: string;
  renter_name: string;
  rental_start_date: string;
  created_at: string;
  paid_owner: boolean;
  paid_company: boolean;
  dresses: DressData;
}

interface FounderProfitData {
  id: string;
  founder_name: string;
  profit_amount: number;
  profit_date: string;
  rental_id: string | null;
  created_at: string;
  updated_at: string;
}

interface FinancialData {
  rentals: RentalData[];
  founderProfits: FounderProfitData[];
}

const fetchFinancialData = async (): Promise<FinancialData> => {
  // Fetch both rentals and founder profits in parallel for better performance
  const [rentalsResult, profitsResult] = await Promise.all([
    supabase
      .from('rentals')
      .select(`
        id,
        renter_name,
        rental_start_date,
        created_at,
        paid_owner,
        paid_company,
        dresses!inner (
          id,
          dress_number,
          rent_price,
          dress_owner,
          color,
          type
        )
      `)
      .order('rental_start_date', { ascending: false }),
    
    supabase
      .from('founder_profits')
      .select('*')
      .order('profit_date', { ascending: false })
  ]);

  if (rentalsResult.error) {
    console.error('Error fetching rentals:', rentalsResult.error);
    throw new Error(rentalsResult.error.message);
  }

  if (profitsResult.error) {
    console.error('Error fetching founder profits:', profitsResult.error);
    throw new Error(profitsResult.error.message);
  }

  // Transform the data to match expected format
  const transformedRentals = (rentalsResult.data || []).map(rental => ({
    ...rental,
    dresses: {
      ...rental.dresses,
      name: `${rental.dresses.dress_number} - ${rental.dresses.color || 'No color'} ${rental.dresses.type || ''}`.trim(),
      price: rental.dresses.rent_price || 0,
      owner_name: rental.dresses.dress_owner || 'Unknown'
    }
  }));

  return {
    rentals: transformedRentals,
    founderProfits: profitsResult.data || []
  };
};

export const useFinancialData = () => {
  return useQuery({
    queryKey: ['financial-data'],
    queryFn: fetchFinancialData,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes (renamed from cacheTime)
  });
};
