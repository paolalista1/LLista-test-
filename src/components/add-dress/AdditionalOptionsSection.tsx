
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { AddDressFormData } from '@/hooks/useAddDressForm';

interface AdditionalOptionsSectionProps {
  formData: AddDressFormData;
  setFormData: (data: AddDressFormData) => void;
  sizeOptions: string[];
}

const AdditionalOptionsSection: React.FC<AdditionalOptionsSectionProps> = ({ formData, setFormData, sizeOptions }) => {
  return (
    <div className="space-y-8">
      <h3 className="text-xl font-semibold text-gray-900">Additional Options</h3>
      
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label htmlFor="second_size_optional" className="text-base font-medium">Second Size (Optional)</Label>
          <Select 
            value={formData.second_size_optional || 'none'} 
            onValueChange={(value) => setFormData({ ...formData, second_size_optional: value === 'none' ? '' : value })}
          >
            <SelectTrigger className="h-12 text-base">
              <SelectValue placeholder="Select second size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {sizeOptions.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label htmlFor="second_size_owner" className="text-base font-medium">Second Size Owner</Label>
          <Input
            id="second_size_owner"
            value={formData.second_size_owner}
            onChange={(e) => setFormData({ ...formData, second_size_owner: e.target.value })}
            placeholder="Second size owner"
            className="h-12 text-base"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="dress_notes" className="text-base font-medium">Notes</Label>
        <Textarea
          id="dress_notes"
          value={formData.dress_notes}
          onChange={(e) => setFormData({ ...formData, dress_notes: e.target.value })}
          placeholder="Any additional notes about the dress"
          rows={4}
          className="min-h-[120px] text-base"
        />
      </div>

      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <Switch
            id="rental_availability"
            checked={formData.rental_availability}
            onCheckedChange={(checked) => setFormData({ ...formData, rental_availability: checked })}
          />
          <Label htmlFor="rental_availability" className="text-base font-medium">Available for Rental</Label>
        </div>

        <div className="flex items-center space-x-4">
          <Switch
            id="try_on_availability"
            checked={formData.try_on_availability}
            onCheckedChange={(checked) => setFormData({ ...formData, try_on_availability: checked })}
          />
          <Label htmlFor="try_on_availability" className="text-base font-medium">Available for Try-On</Label>
        </div>
      </div>
    </div>
  );
};

export default AdditionalOptionsSection;
