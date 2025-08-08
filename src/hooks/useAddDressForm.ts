
import { useState } from 'react';

export interface AddDressFormData {
  color: string;
  color_2_optional: string;
  length: string;
  type: string;
  dress_brand: string;
  dress_notes: string;
  dress_size: string;
  second_size_optional: string;
  second_size_owner: string;
  dress_owner: string;
  dress_owner_phone: string;
  rent_price: string;
  sale_price: string;
  rent_or_sale: string;
  try_on_availability: boolean;
  rental_availability: boolean;
  dress_image_url: string;
}

const initialFormData: AddDressFormData = {
  color: '',
  color_2_optional: '',
  length: '',
  type: '',
  dress_brand: '',
  dress_notes: '',
  dress_size: '',
  second_size_optional: '',
  second_size_owner: '',
  dress_owner: '',
  dress_owner_phone: '',
  rent_price: '',
  sale_price: '',
  rent_or_sale: 'rent',
  try_on_availability: false,
  rental_availability: true,
  dress_image_url: ''
};

export const useAddDressForm = () => {
  const [formData, setFormData] = useState<AddDressFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sizeOptions = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '00', '0', '2', '4', '6', '8', '10', '12'];

  const handleQuickImport = (importedData: any) => {
    setFormData({
      ...formData,
      ...importedData
    });
  };

  const resetForm = () => {
    setFormData(initialFormData);
  };

  return {
    formData,
    setFormData,
    isSubmitting,
    setIsSubmitting,
    sizeOptions,
    handleQuickImport,
    resetForm
  };
};
