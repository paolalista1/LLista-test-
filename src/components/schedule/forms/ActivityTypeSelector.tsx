
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ActivityTypeSelectorProps {
  value: string;
  onChange: (value: string) => void;
  appointmentType: string;
}

const ActivityTypeSelector: React.FC<ActivityTypeSelectorProps> = ({
  value,
  onChange,
  appointmentType
}) => {
  if (appointmentType !== 'appointment') return null;

  return (
    <div className="space-y-2">
      <Label>Activity Type *</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select activity type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="owner-dropoff">Owner Drop-off</SelectItem>
          <SelectItem value="owner-pickup">Owner Pickup</SelectItem>
          <SelectItem value="renter-pickup">Renter Pickup</SelectItem>
          <SelectItem value="renter-return">Renter Return</SelectItem>
          <SelectItem value="try-on">Try-on Appointment</SelectItem>
          <SelectItem value="consultation">Consultation</SelectItem>
          <SelectItem value="being-worn">Dress Being Worn</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ActivityTypeSelector;
