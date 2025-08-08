
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';
import { useCalendarEntries } from '@/hooks/useCalendarEntries';
import { toast } from 'sonner';
import DressSelector from './DressSelector';

interface AddAppointmentFormProps {
  selectedDate: Date;
  onSuccess: () => void;
}

// Helper function to format date consistently without timezone shifts
const formatDateForStorage = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const AddAppointmentForm: React.FC<AddAppointmentFormProps> = ({
  selectedDate,
  onSuccess
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    time: '',
    person: '',
    activity: '',
    dress: '',
    notes: ''
  });
  const { saveAppointment } = useCalendarEntries();

  const handleAddAppointment = async () => {
    if (!newAppointment.time || !newAppointment.person || !newAppointment.activity || !newAppointment.dress) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const dateString = formatDateForStorage(selectedDate);
      console.log('Adding appointment for date:', dateString, 'from selected date:', selectedDate);
      console.log('Appointment data:', newAppointment);
      
      await saveAppointment(dateString, {
        time: newAppointment.time,
        person: newAppointment.person,
        activity: newAppointment.activity,
        dress: newAppointment.dress,
        notes: newAppointment.notes,
        reminded: false
      });
      
      setNewAppointment({ time: '', person: '', activity: '', dress: '', notes: '' });
      setIsEditing(false);
      toast.success('Appointment added successfully!');
      onSuccess();
    } catch (error) {
      toast.error('Failed to add appointment');
      console.error('Error adding appointment:', error);
    }
  };

  return (
    <div className="border-t pt-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">Add New Appointment</h3>
        <Button
          size="sm"
          onClick={() => setIsEditing(!isEditing)}
          variant={isEditing ? "outline" : "default"}
        >
          <Plus className="h-3 w-3 mr-1" />
          {isEditing ? 'Cancel' : 'Add'}
        </Button>
      </div>

      {isEditing && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Input
              value={newAppointment.time}
              onChange={(e) => setNewAppointment(prev => ({ ...prev, time: e.target.value }))}
              placeholder="Time (e.g., 3pm) *"
              required
              className="border-input"
            />
            <Input
              value={newAppointment.person}
              onChange={(e) => setNewAppointment(prev => ({ ...prev, person: e.target.value }))}
              placeholder="Person name *"
              required
              className="border-input"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Select value={newAppointment.activity} onValueChange={(value) => setNewAppointment(prev => ({ ...prev, activity: value }))}>
              <SelectTrigger className="border-input text-muted-foreground data-[placeholder]:text-muted-foreground">
                <SelectValue placeholder="Activity *" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="picking up">Picking up</SelectItem>
                <SelectItem value="dropping off">Dropping off</SelectItem>
                <SelectItem value="wearing">Wearing</SelectItem>
                <SelectItem value="try on">Try on</SelectItem>
              </SelectContent>
            </Select>
            <DressSelector
              value={newAppointment.dress}
              onChange={(value) => setNewAppointment(prev => ({ ...prev, dress: value }))}
              appointmentType="appointment"
            />
          </div>
          <Input
            value={newAppointment.notes}
            onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Notes (optional)"
            className="border-input"
          />
          <Button onClick={handleAddAppointment} className="w-full">
            Add Appointment
          </Button>
        </div>
      )}
    </div>
  );
};

export default AddAppointmentForm;
