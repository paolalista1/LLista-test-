
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import type { AddDressFormData } from '@/hooks/useAddDressForm';

export const submitDressForm = async (
  formData: AddDressFormData,
  setIsSubmitting: (value: boolean) => void,
  onSuccess: () => void,
  resetForm: () => void
) => {
  if (!formData.dress_owner || !formData.rent_price) {
    toast.error('Please fill in required fields (owner and rent price)');
    return;
  }

  setIsSubmitting(true);

  try {
    // Get all existing dress numbers to find the highest one
    const { data: existingDresses, error: fetchError } = await supabase
      .from('dresses')
      .select('dress_number');

    if (fetchError) throw fetchError;

    // Find the highest numerical dress number
    let highestNumber = 0;
    if (existingDresses && existingDresses.length > 0) {
      existingDresses.forEach(dress => {
        const numericPart = parseInt(dress.dress_number.replace(/\D/g, '')) || 0;
        if (numericPart > highestNumber) {
          highestNumber = numericPart;
        }
      });
    }

    const dressNumber = (highestNumber + 1).toString();

    console.log(`Creating new dress with number: ${dressNumber} (highest existing: ${highestNumber})`);

    const insertData = {
      dress_number: dressNumber,
      color: formData.color || null,
      color_2_optional: formData.color_2_optional || null,
      length: formData.length || null,
      type: formData.type || null,
      dress_brand: formData.dress_brand || null,
      dress_notes: formData.dress_notes || null,
      dress_size: formData.dress_size || null,
      second_size_optional: formData.second_size_optional || null,
      second_size_owner: formData.second_size_owner || null,
      dress_owner: formData.dress_owner,
      dress_owner_phone: formData.dress_owner_phone || null,
      rent_price: parseFloat(formData.rent_price),
      sale_price: formData.sale_price ? parseFloat(formData.sale_price) : null,
      rent_or_sale: formData.rent_or_sale,
      try_on_availability: formData.try_on_availability,
      rental_availability: formData.rental_availability,
      profit_percentage_owner: 70,
      profit_percentage_company: 30,
      dress_image_url: formData.dress_image_url || null
    };

    const { error } = await supabase
      .from('dresses')
      .insert(insertData);

    if (error) throw error;

    toast.success(`Dress ${dressNumber} added successfully!`);
    resetForm();
    onSuccess();
  } catch (error) {
    console.error('Error adding dress:', error);
    toast.error('Failed to add dress');
  } finally {
    setIsSubmitting(false);
  }
};
