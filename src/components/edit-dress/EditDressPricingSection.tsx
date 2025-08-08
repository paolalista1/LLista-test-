
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface EditDressPricingSectionProps {
  formData: {
    rent_price: string;
    sale_price: string;
    rent_or_sale: string;
  };
  setFormData: (data: any) => void;
}

const EditDressPricingSection: React.FC<EditDressPricingSectionProps> = ({
  formData,
  setFormData
}) => {
  const showRentPrice = formData.rent_or_sale === 'rent' || formData.rent_or_sale === 'both';
  const showSalePrice = formData.rent_or_sale === 'sale' || formData.rent_or_sale === 'both';

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="rent_or_sale">Available for *</Label>
        <Select 
          value={formData.rent_or_sale} 
          onValueChange={(value) => setFormData({...formData, rent_or_sale: value})}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select availability type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rent">Rent Only</SelectItem>
            <SelectItem value="sale">Sale Only</SelectItem>
            <SelectItem value="both">Both Rent & Sale</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {showRentPrice && (
          <div>
            <Label htmlFor="rent_price">Rent Price ($) *</Label>
            <Input
              id="rent_price"
              type="number"
              step="0.01"
              value={formData.rent_price}
              onChange={(e) => setFormData({...formData, rent_price: e.target.value})}
              placeholder="Enter rent price"
            />
          </div>
        )}

        {showSalePrice && (
          <div>
            <Label htmlFor="sale_price">Sale Price ($) {formData.rent_or_sale === 'sale' ? '*' : ''}</Label>
            <Input
              id="sale_price"
              type="number"
              step="0.01"
              value={formData.sale_price}
              onChange={(e) => setFormData({...formData, sale_price: e.target.value})}
              placeholder="Enter sale price"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default EditDressPricingSection;
