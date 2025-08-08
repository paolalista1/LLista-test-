
import React from 'react';
import OwnerInformationSection from './OwnerInformationSection';
import PricingSection from './PricingSection';
import DressDetailsSection from './DressDetailsSection';
import AdditionalOptionsSection from './AdditionalOptionsSection';
import type { AddDressFormData } from '@/hooks/useAddDressForm';

interface AddDressFormFieldsProps {
  formData: AddDressFormData;
  setFormData: (data: AddDressFormData) => void;
  sizeOptions: string[];
}

const AddDressFormFields: React.FC<AddDressFormFieldsProps> = ({ formData, setFormData, sizeOptions }) => {
  return (
    <div className="space-y-12">
      <OwnerInformationSection 
        formData={formData}
        setFormData={setFormData}
      />

      <PricingSection 
        formData={formData}
        setFormData={setFormData}
      />

      <DressDetailsSection 
        formData={formData}
        setFormData={setFormData}
        sizeOptions={sizeOptions}
      />

      <AdditionalOptionsSection 
        formData={formData}
        setFormData={setFormData}
        sizeOptions={sizeOptions}
      />
    </div>
  );
};

export default AddDressFormFields;
