
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export const fetchAllDresses = async () => {
  const { data: dresses, error: fetchError } = await supabase
    .from('dresses')
    .select('*'); // Select ALL columns to see what we're working with

  if (fetchError) throw fetchError;

  if (!dresses || dresses.length === 0) {
    toast.info('No dresses found to process');
    return null;
  }

  console.log(`Found ${dresses.length} dresses to check for data correction`);
  console.log('Sample dress data:', dresses[0]); // Log the first dress to see all columns
  return dresses;
};

export const updateDress = async (dress: any, updates: any) => {
  console.log(`Updating dress ${dress.dress_number} with:`, updates);
  console.log('Original dress data:', dress);
  
  const { error: updateError } = await supabase
    .from('dresses')
    .update(updates)
    .eq('id', dress.id);

  if (updateError) {
    console.error(`Error updating dress ${dress.dress_number}:`, updateError);
    return false;
  }

  console.log(`Successfully updated dress ${dress.dress_number}`);
  return true;
};
