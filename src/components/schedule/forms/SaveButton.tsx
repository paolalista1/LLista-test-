
import React from 'react';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';

interface SaveButtonProps {
  appointmentType: string;
  onSave: () => void;
}

const SaveButton: React.FC<SaveButtonProps> = ({ appointmentType, onSave }) => {
  return (
    <div className="flex justify-end pt-4">
      <Button onClick={onSave}>
        <Save className="h-4 w-4 mr-2" />
        {appointmentType === 'rental' ? 'Create Rental' : 'Save Appointment'}
      </Button>
    </div>
  );
};

export default SaveButton;
