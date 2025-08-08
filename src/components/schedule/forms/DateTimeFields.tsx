
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface DateTimeFieldsProps {
  appointmentType: string;
  rentalStartDate: Date;
  rentalEndDate: Date;
  time: string;
  onRentalStartDateChange: (date: Date) => void;
  onRentalEndDateChange: (date: Date) => void;
  onTimeChange: (time: string) => void;
}

const DateTimeFields: React.FC<DateTimeFieldsProps> = ({
  appointmentType,
  rentalStartDate,
  rentalEndDate,
  time,
  onRentalStartDateChange,
  onRentalEndDateChange,
  onTimeChange
}) => {
  // Get today's date for minimum date validation
  const today = new Date().toISOString().split('T')[0];
  
  // Set max date to 6 months from now for reasonable bounds
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 6);
  const maxDateString = maxDate.toISOString().split('T')[0];

  return (
    <>
      {appointmentType === 'rental' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Rental Start Date *</Label>
            <Input
              type="date"
              value={rentalStartDate.toISOString().split('T')[0]}
              onChange={(e) => onRentalStartDateChange(new Date(e.target.value))}
              min={today}
              max={maxDateString}
            />
          </div>
          <div className="space-y-2">
            <Label>Rental End Date *</Label>
            <Input
              type="date"
              value={rentalEndDate.toISOString().split('T')[0]}
              onChange={(e) => onRentalEndDateChange(new Date(e.target.value))}
              min={rentalStartDate.toISOString().split('T')[0]}
              max={maxDateString}
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label>Time</Label>
        <Input
          value={time}
          onChange={(e) => onTimeChange(e.target.value)}
          placeholder="e.g., 5pm, 3:30, 4:15pm"
        />
      </div>
    </>
  );
};

export default DateTimeFields;
