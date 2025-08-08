
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { AddDressFormData } from '@/hooks/useAddDressForm';

interface PricingSectionProps {
  formData: AddDressFormData;
  setFormData: (data: AddDressFormData) => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({ formData, setFormData }) => {
  return (
    <div className="space-y-8">
      <h3 className="text-xl font-semibold text-gray-900">Pricing</h3>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label htmlFor="rent_price" className="text-base font-medium">Rent Price *</Label>
          <Input
            id="rent_price"
            type="number"
            step="0.01"
            value={formData.rent_price}
            onChange={(e) => setFormData({ ...formData, rent_price: e.target.value })}
            placeholder="0.00"
            required
            className="h-12 text-base"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="rent_or_sale" className="text-base font-medium">Rent or Sale</Label>
          <Select value={formData.rent_or_sale} onValueChange={(value) => setFormData({ ...formData, rent_or_sale: value })}>
            <SelectTrigger className="h-12 text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rent">Rent</SelectItem>
              <SelectItem value="sale">Sale</SelectItem>
              <SelectItem value="both">Both</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {(formData.rent_or_sale === 'sale' || formData.rent_or_sale === 'both') && (
        <div className="space-y-3">
          <Label htmlFor="sale_price" className="text-base font-medium">Sale Price</Label>
          <Input
            id="sale_price"
            type="number"
            step="0.01"
            value={formData.sale_price}
            onChange={(e) => setFormData({ ...formData, sale_price: e.target.value })}
            placeholder="0.00"
            className="h-12 text-base max-w-lg"
          />
        </div>
      )}
    </div>
  );
};

export default PricingSection;
