
import React, { useState } from 'react';
import { useCalendarEntries } from '@/hooks/useCalendarEntries';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import AppointmentTypeSelector from './AppointmentTypeSelector';
import DressSelector from './DressSelector';
import ParticipantInfo from './ParticipantInfo';
import ActivityTypeSelector from './ActivityTypeSelector';
import DateTimeFields from './DateTimeFields';
import NotesField from './NotesField';
import SaveButton from './SaveButton';

interface BookingFormProps {
  selectedDate?: Date | null;
  onSuccess?: () => void;
  onClose: () => void;
}

// Helper function to format date consistently without timezone shifts
const formatDateForStorage = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDateTimeForStorage = (date: Date, time: string): string | null => {
  if (!time) return null;
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  let hours = 0;
  let minutes = 0;
  
  const timeMatch = time.toLowerCase().match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
  if (timeMatch) {
    hours = parseInt(timeMatch[1]);
    minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0;
    const ampm = timeMatch[3];
    
    if (ampm === 'pm' && hours !== 12) {
      hours += 12;
    } else if (ampm === 'am' && hours === 12) {
      hours = 0;
    }
  }
  
  const hoursStr = String(hours).padStart(2, '0');
  const minutesStr = String(minutes).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hoursStr}:${minutesStr}:00`;
};

const BookingForm: React.FC<BookingFormProps> = ({ 
  selectedDate,
  onSuccess,
  onClose
}) => {
  const [formData, setFormData] = useState({
    appointmentType: '',
    dress: '',
    participantName: '',
    renterEmail: '',
    rentalStartDate: selectedDate || new Date(),
    rentalEndDate: selectedDate || new Date(),
    activityType: '',
    date: selectedDate || new Date(),
    time: '',
    notes: ''
  });

  const { saveAppointment } = useCalendarEntries();

  const handleSave = async () => {
    if (!formData.appointmentType || !formData.dress || !formData.participantName) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (formData.appointmentType === 'rental') {
        if (!formData.renterEmail) {
          toast.error('Email is required for rentals');
          return;
        }

        const { error: rentalError } = await supabase
          .from('rentals')
          .insert({
            dress_id: formData.dress,
            renter_name: formData.participantName,
            rental_start_date: formatDateForStorage(formData.rentalStartDate),
            rental_end_date: formatDateForStorage(formData.rentalEndDate),
            pickup_time: formatDateTimeForStorage(formData.date, formData.time),
            status: 'confirmed'
          });

        if (rentalError) throw rentalError;
        toast.success('Rental scheduled successfully!');
      } else {
        if (!formData.activityType) {
          toast.error('Activity type is required for appointments');
          return;
        }

        const dateString = formatDateForStorage(formData.date);
        console.log('Saving appointment for date:', dateString, 'from form date:', formData.date);
        
        await saveAppointment(dateString, {
          time: formData.time,
          person: formData.participantName,
          activity: formData.activityType,
          dress: formData.dress,
          notes: formData.notes
        });
        
        toast.success('Appointment scheduled successfully!');
      }
      
      onSuccess?.();
      onClose();
    } catch (error) {
      toast.error('Failed to schedule appointment');
      console.error('Error saving appointment:', error);
    }
  };

  return (
    <div className="space-y-6">
      <AppointmentTypeSelector
        value={formData.appointmentType}
        onChange={(value) => setFormData({...formData, appointmentType: value})}
      />

      <DressSelector
        value={formData.dress}
        onChange={(value) => setFormData({...formData, dress: value})}
        appointmentType={formData.appointmentType}
      />

      <ParticipantInfo
        appointmentType={formData.appointmentType}
        participantName={formData.participantName}
        renterEmail={formData.renterEmail}
        onParticipantNameChange={(value) => setFormData({...formData, participantName: value})}
        onRenterEmailChange={(value) => setFormData({...formData, renterEmail: value})}
      />

      <ActivityTypeSelector
        value={formData.activityType}
        onChange={(value) => setFormData({...formData, activityType: value})}
        appointmentType={formData.appointmentType}
      />

      <DateTimeFields
        appointmentType={formData.appointmentType}
        rentalStartDate={formData.rentalStartDate}
        rentalEndDate={formData.rentalEndDate}
        time={formData.time}
        onRentalStartDateChange={(date) => setFormData({...formData, rentalStartDate: date})}
        onRentalEndDateChange={(date) => setFormData({...formData, rentalEndDate: date})}
        onTimeChange={(time) => setFormData({...formData, time})}
      />

      <NotesField
        value={formData.notes}
        onChange={(notes) => setFormData({...formData, notes})}
      />

      <SaveButton
        appointmentType={formData.appointmentType}
        onSave={handleSave}
      />
    </div>
  );
};

export default BookingForm;
