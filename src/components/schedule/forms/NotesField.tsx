
import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface NotesFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const NotesField: React.FC<NotesFieldProps> = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <Label>Additional Notes</Label>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Payment status, special instructions, etc..."
        rows={3}
      />
    </div>
  );
};

export default NotesField;
