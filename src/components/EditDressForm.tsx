
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { type Dress } from '@/lib/supabase';
import BasicDressFields from './edit-dress/BasicDressFields';
import EditDressPricingSection from './edit-dress/EditDressPricingSection';
import SalesAndAvailabilityFields from './edit-dress/SalesAndAvailabilityFields';
import EditDressImageSection from './edit-dress/EditDressImageSection';
import DeleteDressDialog from './edit-dress/DeleteDressDialog';

interface EditDressFormProps {
  dress: Dress;
  onSuccess: () => void;
}

const EditDressForm: React.FC<EditDressFormProps> = ({ dress, onSuccess }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [formData, setFormData] = useState({
    color: dress.color || '',
    color_2_optional: dress.color_2_optional || '',
    length: dress.length || '',
    type: dress.type || '',
    dress_brand: dress.dress_brand || '',
    dress_notes: dress.dress_notes || '',
    dress_size: dress.dress_size || '',
    second_size_optional: dress.second_size_optional || '',
    second_size_owner: dress.second_size_owner || '',
    dress_owner: dress.dress_owner || '',
    dress_owner_phone: dress.dress_owner_phone || '',
    rent_price: dress.rent_price?.toString() || '',
    sale_price: dress.sale_price?.toString() || '',
    rent_or_sale: dress.rent_or_sale || 'rent',
    try_on_availability: dress.try_on_availability || false,
    rental_availability: dress.rental_availability !== false,
    dress_image_url: dress.dress_image_url || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sizeOptions = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '00', '0', '2', '4', '6', '8', '10', '12'];

  const isFormValid = () => {
    const basicFieldsValid = (
      formData.dress_owner &&
      formData.dress_size &&
      formData.color &&
      formData.length &&
      formData.type &&
      formData.dress_image_url
    );

    // Conditional pricing validation
    const isRentOnly = formData.rent_or_sale === 'rent';
    const isSaleOnly = formData.rent_or_sale === 'sale';
    const isBoth = formData.rent_or_sale === 'both';

    let pricingValid = false;
    if (isRentOnly) {
      pricingValid = !!formData.rent_price;
    } else if (isSaleOnly) {
      pricingValid = !!formData.sale_price;
    } else if (isBoth) {
      pricingValid = !!formData.rent_price && !!formData.sale_price;
    }

    return basicFieldsValid && pricingValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const updateData = {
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
        rent_price: formData.rent_price ? parseFloat(formData.rent_price) : null,
        sale_price: formData.sale_price ? parseFloat(formData.sale_price) : null,
        rent_or_sale: formData.rent_or_sale,
        try_on_availability: formData.try_on_availability,
        rental_availability: formData.rental_availability,
        dress_image_url: formData.dress_image_url || null
      };

      const { error } = await supabase
        .from('dresses')
        .update(updateData)
        .eq('id', dress.id);

      if (error) throw error;

      toast.success('Dress updated successfully!');
      setIsOpen(false);
      onSuccess();
    } catch (error) {
      console.error('Error updating dress:', error);
      toast.error('Failed to update dress');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    onSuccess();
  };

  const handleDeleteSuccess = () => {
    setIsOpen(false);
    onSuccess();
  };

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, dress_image_url: url });
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Dress #{dress.dress_number}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <BasicDressFields 
            formData={formData} 
            setFormData={setFormData} 
            sizeOptions={sizeOptions} 
          />
          
          <EditDressPricingSection 
            formData={formData} 
            setFormData={setFormData} 
          />

          <SalesAndAvailabilityFields 
            formData={formData} 
            setFormData={setFormData} 
          />

          <EditDressImageSection
            currentImageUrl={formData.dress_image_url}
            onImageUrlChange={handleImageUrlChange}
          />

          <div className="flex gap-2">
            <DeleteDressDialog dress={dress} onSuccess={handleDeleteSuccess} />
            
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !isFormValid()} className="flex-1">
              {isSubmitting ? 'Updating...' : 'Update'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditDressForm;
