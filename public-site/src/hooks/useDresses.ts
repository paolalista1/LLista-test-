
import { useQuery } from '@tanstack/react-query'
import { supabase, type Dress } from '@/lib/supabase'

export const useDresses = () => {
  return useQuery({
    queryKey: ['public-dresses'],
    queryFn: async (): Promise<Dress[]> => {
      const { data, error } = await supabase
        .from('dresses')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching dresses:', error)
        throw new Error(error.message)
      }

      // Optimized sorting without logging
      const sortedData = (data || []).sort((a, b) => {
        const numA = parseInt(a.dress_number.replace(/\D/g, '')) || 0;
        const numB = parseInt(b.dress_number.replace(/\D/g, '')) || 0;
        return numB - numA; // Descending order
      });

      return sortedData;
    },
  })
}
