
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export const deleteSpecificDresses = async (dressNumbers: string[]) => {
  try {
    console.log('Starting deletion of dresses:', dressNumbers);

    // First get dress IDs for the dress numbers we want to delete
    const { data: dressesToDelete, error: dressQueryError } = await supabase
      .from('dresses')
      .select('id')
      .in('dress_number', dressNumbers);

    if (dressQueryError) {
      console.error('Error querying dresses:', dressQueryError);
      throw dressQueryError;
    }

    if (!dressesToDelete || dressesToDelete.length === 0) {
      console.log('No dresses found to delete');
      toast.success(`No dresses found with numbers ${dressNumbers.join(', ')}`);
      return true;
    }

    const dressIds = dressesToDelete.map(dress => dress.id);
    console.log('Found dress IDs to delete:', dressIds);

    // Get rental IDs that reference these dresses
    const { data: rentalIds, error: rentalQueryError } = await supabase
      .from('rentals')
      .select('id')
      .in('dress_id', dressIds);

    if (rentalQueryError) {
      console.error('Error querying rentals:', rentalQueryError);
    }

    const rentalIdsList = rentalIds?.map(rental => rental.id) || [];

    // Delete founder_profits that reference rentals which reference these dresses
    if (rentalIdsList.length > 0) {
      const { error: founderProfitsError } = await supabase
        .from('founder_profits')
        .delete()
        .in('rental_id', rentalIdsList);

      if (founderProfitsError) {
        console.error('Error deleting founder profits:', founderProfitsError);
      }
    }

    // Delete damages that reference these dresses
    const { error: damagesError } = await supabase
      .from('damages')
      .delete()
      .in('dress_id', dressIds);

    if (damagesError) {
      console.error('Error deleting damages:', damagesError);
    }

    // Delete owner_requests that reference these dresses
    const { error: ownerRequestsError } = await supabase
      .from('owner_requests')
      .delete()
      .in('dress_id', dressIds);

    if (ownerRequestsError) {
      console.error('Error deleting owner requests:', ownerRequestsError);
    }

    // Delete rentals that reference these dresses
    const { error: rentalsError } = await supabase
      .from('rentals')
      .delete()
      .in('dress_id', dressIds);

    if (rentalsError) {
      console.error('Error deleting rentals:', rentalsError);
    }

    // Finally delete the dresses themselves
    const { error: dressesError } = await supabase
      .from('dresses')
      .delete()
      .in('dress_number', dressNumbers);

    if (dressesError) throw dressesError;

    console.log('Successfully deleted dresses:', dressNumbers);
    toast.success(`Dresses ${dressNumbers.join(', ')} deleted successfully`);
    return true;
  } catch (error) {
    console.error('Error deleting specific dresses:', error);
    toast.error('Failed to delete dresses');
    return false;
  }
};
