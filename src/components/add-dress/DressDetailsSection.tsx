
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import ImageUploadSection from './ImageUploadSection';
import type { AddDressFormData } from '@/hooks/useAddDressForm';

interface DressDetailsSectionProps {
  formData: AddDressFormData;
  setFormData: (data: AddDressFormData) => void;
  sizeOptions: string[];
}

const DressDetailsSection: React.FC<DressDetailsSectionProps> = ({ formData, setFormData, sizeOptions }) => {
  const colorOptions = [
    'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Pink', 
    'Black', 'Brown', 'Beige', 'White', 'Grey', 'Denim', 'Multicolor', 'Silver', 'Gold'
  ];

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold mb-6 text-gray-900">Dress Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Color */}
          <div className="space-y-2">
            <Label htmlFor="color">Primary Color *</Label>
            <Select value={formData.color} onValueChange={(value) => setFormData({ ...formData, color: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select primary color" />
              </SelectTrigger>
              <SelectContent>
                {colorOptions.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Optional Second Color */}
          <div className="space-y-2">
            <Label htmlFor="color_2_optional">Secondary Color (Optional)</Label>
            <Select 
              value={formData.color_2_optional || 'none'} 
              onValueChange={(value) => setFormData({ ...formData, color_2_optional: value === 'none' ? '' : value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select secondary color" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {colorOptions.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Length */}
          <div className="space-y-2">
            <Label htmlFor="length">Length *</Label>
            <Select value={formData.length} onValueChange={(value) => setFormData({ ...formData, length: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select length" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mini">Mini</SelectItem>
                <SelectItem value="Midi">Midi</SelectItem>
                <SelectItem value="Maxi">Maxi</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Type *</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Dress">Dress</SelectItem>
                <SelectItem value="Top">Top</SelectItem>
                <SelectItem value="Skirt">Skirt</SelectItem>
                <SelectItem value="Set">Set</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Primary Size */}
          <div className="space-y-2">
            <Label htmlFor="dress_size">Primary Size *</Label>
            <Select value={formData.dress_size} onValueChange={(value) => setFormData({ ...formData, dress_size: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {sizeOptions.map((size) => (
                  <SelectItem key={size} value={size}>{size}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Brand */}
          <div className="space-y-2">
            <Label htmlFor="dress_brand">Brand (Optional)</Label>
            <Input
              id="dress_brand"
              placeholder="e.g., Jovani, Sherri Hill, Mac Duggal"
              value={formData.dress_brand}
              onChange={(e) => setFormData({ ...formData, dress_brand: e.target.value })}
            />
          </div>
        </div>

        {/* Notes */}
        <div className="mt-6 space-y-2">
          <Label htmlFor="dress_notes">Additional Notes (Optional)</Label>
          <Textarea
            id="dress_notes"
            placeholder="Any additional details about the dress..."
            value={formData.dress_notes}
            onChange={(e) => setFormData({ ...formData, dress_notes: e.target.value })}
            rows={3}
          />
        </div>

        {/* Image Upload Section */}
        <div className="mt-8">
          <ImageUploadSection
            currentImageUrl={formData.dress_image_url}
            onImageUrlChange={(url) => setFormData({ ...formData, dress_image_url: url })}
          />
        </div>
      </div>
    </div>
  );
};

export default DressDetailsSection;
