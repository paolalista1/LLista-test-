
import React from 'react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

interface SalesAndAvailabilityFieldsProps {
  formData: {
    try_on_availability: boolean;
    rental_availability: boolean;
  };
  setFormData: (data: any) => void;
}

const SalesAndAvailabilityFields: React.FC<SalesAndAvailabilityFieldsProps> = ({
  formData,
  setFormData
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Availability Settings</h3>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="rental_availability"
            checked={formData.rental_availability}
            onCheckedChange={(checked) => setFormData({...formData, rental_availability: checked})}
          />
          <Label htmlFor="rental_availability">Available for rental</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="try_on_availability"
            checked={formData.try_on_availability}
            onCheckedChange={(checked) => setFormData({...formData, try_on_availability: checked})}
          />
          <Label htmlFor="try_on_availability">Available for try-on</Label>
        </div>
      </div>
    </div>
  );
};

export default SalesAndAvailabilityFields;
