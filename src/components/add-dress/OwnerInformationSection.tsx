
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { AddDressFormData } from '@/hooks/useAddDressForm';

interface OwnerInformationSectionProps {
  formData: AddDressFormData;
  setFormData: (data: AddDressFormData) => void;
}

const OwnerInformationSection: React.FC<OwnerInformationSectionProps> = ({ formData, setFormData }) => {
  return (
    <div className="space-y-8">
      <h3 className="text-xl font-semibold text-gray-900">Owner Information</h3>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label htmlFor="dress_owner" className="text-base font-medium">Dress Owner *</Label>
          <Input
            id="dress_owner"
            value={formData.dress_owner}
            onChange={(e) => setFormData({ ...formData, dress_owner: e.target.value })}
            placeholder="Enter owner name"
            required
            className="h-12 text-base"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="dress_owner_phone" className="text-base font-medium">Owner Phone Number</Label>
          <Input
            id="dress_owner_phone"
            value={formData.dress_owner_phone}
            onChange={(e) => setFormData({ ...formData, dress_owner_phone: e.target.value })}
            placeholder="Enter phone number"
            className="h-12 text-base"
          />
        </div>
      </div>
    </div>
  );
};

export default OwnerInformationSection;
