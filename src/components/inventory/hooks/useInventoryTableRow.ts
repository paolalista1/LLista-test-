
import { useState } from 'react';
import { supabase, type Dress } from '@/lib/supabase';
import { toast } from 'sonner';

export const useInventoryTableRow = (dress: Dress, onDressUpdate: () => void) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleTryOnToggle = async (checked: boolean) => {
    try {
      const { error } = await supabase
        .from('dresses')
        .update({ try_on_availability: checked })
        .eq('id', dress.id);

      if (error) throw error;

      toast.success(`${dress.dress_number} ${checked ? 'marked as available' : 'removed from availability'} for try-on`);
      onDressUpdate();
    } catch (error) {
      console.error('Error updating try-on status:', error);
      toast.error('Failed to update try-on status');
    }
  };

  const handleAvailabilityChange = async (value: string) => {
    try {
      let updateData: any = {};
      
      if (value === 'available') {
        updateData = { rental_availability: true, rent_or_sale: 'rent' };
      } else if (value === 'unavailable') {
        updateData = { rental_availability: false, rent_or_sale: 'rent' };
      } else if (value === 'sold') {
        updateData = { rental_availability: false, rent_or_sale: 'sale' };
      }

      const { error } = await supabase
        .from('dresses')
        .update(updateData)
        .eq('id', dress.id);

      if (error) throw error;

      toast.success(`${dress.dress_number} marked as ${value}`);
      onDressUpdate();
    } catch (error) {
      console.error('Error updating availability status:', error);
      toast.error('Failed to update availability status');
    }
  };

  const handleRentSaleChange = async (value: string) => {
    try {
      const { error } = await supabase
        .from('dresses')
        .update({ rent_or_sale: value })
        .eq('id', dress.id);

      if (error) throw error;

      toast.success(`${dress.dress_number} updated to ${value}`);
      onDressUpdate();
    } catch (error) {
      console.error('Error updating rent/sale status:', error);
      toast.error('Failed to update rent/sale status');
    }
  };

  const handleEditClick = () => {
    setIsEditDialogOpen(true);
  };

  const handleEditSuccess = () => {
    setIsEditDialogOpen(false);
    onDressUpdate();
  };

  const getAvailabilityStatus = () => {
    if (dress.rent_or_sale === 'sale' && !dress.rental_availability) {
      return 'sold';
    } else if (!dress.rental_availability) {
      return 'unavailable';
    } else {
      return 'available';
    }
  };

  return {
    isEditDialogOpen,
    setIsEditDialogOpen,
    handleTryOnToggle,
    handleAvailabilityChange,
    handleRentSaleChange,
    handleEditClick,
    handleEditSuccess,
    getAvailabilityStatus
  };
};
