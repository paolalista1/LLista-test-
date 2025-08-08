
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export const markAllDressesAsRent = async () => {
  try {
    const { error } = await supabase
      .from('dresses')
      .update({ rent_or_sale: 'rent' })
      .neq('id', '00000000-0000-0000-0000-000000000000');

    if (error) throw error;

    toast.success('All dresses marked as "rent" successfully!');
    return true;
  } catch (error) {
    console.error('Error updating dresses:', error);
    toast.error('Failed to update dresses');
    return false;
  }
};
