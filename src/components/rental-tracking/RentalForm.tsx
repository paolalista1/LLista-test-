
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import DressSelectionDropdown from './DressSelectionDropdown';

interface Dress {
  id: string;
  name: string;
  price: number;
  owner_name: string;
  color?: string | null;
  length?: string | null;
  type?: string | null;
}

interface RentalFormProps {
  dresses: Dress[];
  dressId: string;
  renterName: string;
  rentalDate: string;
  onDressChange: (dressId: string) => void;
  onRenterNameChange: (name: string) => void;
  onRentalDateChange: (date: string) => void;
  isLoading: boolean;
}

const RentalForm: React.FC<RentalFormProps> = ({
  dresses,
  dressId,
  renterName,
  rentalDate,
  onDressChange,
  onRenterNameChange,
  onRentalDateChange,
  isLoading
}) => {
  // Get today's date for minimum date validation
  const today = new Date().toISOString().split('T')[0];
  
  // Set max date to 6 months from now for reasonable bounds
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 6);
  const maxDateString = maxDate.toISOString().split('T')[0];

  return (
    <div className="space-y-4">
      <DressSelectionDropdown
        dresses={dresses}
        value={dressId}
        onValueChange={onDressChange}
        disabled={isLoading}
      />

      <div className="space-y-2">
        <Label>Renter Name *</Label>
        <Input
          value={renterName}
          onChange={(e) => onRenterNameChange(e.target.value)}
          placeholder="Enter renter name"
        />
      </div>
      
      <div className="space-y-2">
        <Label>Rental Date *</Label>
        <Input
          type="date"
          value={rentalDate}
          onChange={(e) => onRentalDateChange(e.target.value)}
          min={today}
          max={maxDateString}
        />
      </div>
    </div>
  );
};

export default RentalForm;
