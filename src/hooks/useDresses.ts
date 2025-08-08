import { useQuery } from '@tanstack/react-query'
import { supabase, type Dress } from '@/lib/supabase'

interface UseDressesOptions {
  page?: number;
  limit?: number;
  search?: string;
  ownerFilter?: string;
  availabilityFilter?: string;
}

export const useDresses = (options: UseDressesOptions = {}) => {
  const { page = 1, limit = 100, search = '', ownerFilter = 'all', availabilityFilter = 'all' } = options;

  return useQuery({
    queryKey: ['dresses', page, limit, search, ownerFilter, availabilityFilter],
    queryFn: async (): Promise<{ data: Dress[]; count: number }> => {
      console.log('Fetching dresses with options:', { page, limit, search, ownerFilter, availabilityFilter });
      
      let query = supabase
        .from('dresses')
        .select('*', { count: 'exact' })
        .order('dress_number_numeric', { ascending: false });

      // Enhanced search filter with all fields and smart keyword detection
      if (search) {
        const searchLower = search.toLowerCase().trim();
        
        // Check for special keywords and apply filters
        if (searchLower.includes('available')) {
          query = query.eq('rental_availability', true);
        } else if (searchLower.includes('rented') || searchLower.includes('unavailable')) {
          query = query.eq('rental_availability', false);
        }
        
        // Try-on availability keywords
        if (searchLower.includes('try-on') || searchLower.includes('tryon') || searchLower.includes('try on')) {
          query = query.eq('try_on_availability', true);
        }
        
        // Rent/sale keywords - only if not searching for "renter"
        if (searchLower.includes('rent') && !searchLower.includes('renter')) {
          query = query.ilike('rent_or_sale', '%rent%');
        }
        if (searchLower.includes('sale')) {
          query = query.ilike('rent_or_sale', '%sale%');
        }
        if (searchLower.includes('both')) {
          query = query.eq('rent_or_sale', 'both');
        }
        
        // Remove keywords from search for text search
        const textSearch = search
          .replace(/\b(available|rented|unavailable|try-?on|rent|sale|both)\b/gi, '')
          .trim();
        
        // Apply comprehensive text search if there's remaining text
        if (textSearch) {
          const searchPattern = `%${textSearch}%`;
          query = query.or([
            `dress_number.ilike.${searchPattern}`,
            `color.ilike.${searchPattern}`,
            `color_2_optional.ilike.${searchPattern}`,
            `type.ilike.${searchPattern}`,
            `dress_brand.ilike.${searchPattern}`,
            `dress_owner.ilike.${searchPattern}`,
            `dress_size.ilike.${searchPattern}`,
            `size.ilike.${searchPattern}`,
            `second_size_optional.ilike.${searchPattern}`,
            `length.ilike.${searchPattern}`,
            `dress_notes.ilike.${searchPattern}`,
            `rent_or_sale.ilike.${searchPattern}`
          ].join(','));
        } else if (!searchLower.match(/\b(available|rented|unavailable|try-?on|rent|sale|both)\b/)) {
          // If no keywords found, do comprehensive text search with original search
          const searchPattern = `%${search}%`;
          query = query.or([
            `dress_number.ilike.${searchPattern}`,
            `color.ilike.${searchPattern}`,
            `color_2_optional.ilike.${searchPattern}`,
            `type.ilike.${searchPattern}`,
            `dress_brand.ilike.${searchPattern}`,
            `dress_owner.ilike.${searchPattern}`,
            `dress_size.ilike.${searchPattern}`,
            `size.ilike.${searchPattern}`,
            `second_size_optional.ilike.${searchPattern}`,
            `length.ilike.${searchPattern}`,
            `dress_notes.ilike.${searchPattern}`,
            `rent_or_sale.ilike.${searchPattern}`
          ].join(','));
        }
      }

      // Apply owner filter (keep existing functionality)
      if (ownerFilter !== 'all') {
        query = query.eq('dress_owner', ownerFilter);
      }

      // Apply availability filter (keep existing functionality)
      if (availabilityFilter === 'available') {
        query = query.eq('rental_availability', true);
      } else if (availabilityFilter === 'rented') {
        query = query.eq('rental_availability', false);
      }

      // Apply pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) {
        console.error('Error fetching dresses:', error);
        throw new Error(error.message);
      }

      console.log(`Fetched ${data?.length || 0} dresses (page ${page}, total: ${count})`);
      
      return {
        data: data || [],
        count: count || 0
      };
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

// Hook for fetching all dresses (used in bulk operations)
export const useAllDresses = () => {
  return useQuery({
    queryKey: ['all-dresses'],
    queryFn: async (): Promise<Dress[]> => {
      const { data, error } = await supabase
        .from('dresses')
        .select('*')
        .order('dress_number_numeric', { ascending: false });

      if (error) {
        console.error('Error fetching all dresses:', error);
        throw new Error(error.message);
      }

      return data || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });
};
