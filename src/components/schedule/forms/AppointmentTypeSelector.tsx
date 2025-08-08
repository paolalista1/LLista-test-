
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AppointmentTypeSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const AppointmentTypeSelector: React.FC<AppointmentTypeSelectorProps> = ({
  value,
  onChange
}) => {
  return (
    <div className="space-y-2">
      <Label>Appointment Type *</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="Choose appointment type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="rental">Full Rental</SelectItem>
          <SelectItem value="appointment">Simple Appointment</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default AppointmentTypeSelector;
