
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DayAppointments } from '@/types/calendar';
import { useCalendarEntries } from '@/hooks/useCalendarEntries';
import { toast } from 'sonner';
import AppointmentList from './appointments/AppointmentList';
import AddAppointmentForm from './forms/AddAppointmentForm';

interface AppointmentDetailsDialogProps {
  selectedDate: Date | null;
  appointments: DayAppointments | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

// Helper function to format date consistently without timezone shifts
const formatDateForStorage = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const AppointmentDetailsDialog: React.FC<AppointmentDetailsDialogProps> = ({
  selectedDate,
  appointments,
  isOpen,
  onClose,
  onSuccess
}) => {
  const { saveEntry, entries } = useCalendarEntries();

  const handleDeleteAppointment = async (index: number) => {
    if (!selectedDate || !appointments) return;

    try {
      const dateString = formatDateForStorage(selectedDate);
      console.log('Deleting appointment for date:', dateString, 'from selected date:', selectedDate);
      
      const existingEntry = entries[dateString];
      
      if (existingEntry?.content) {
        try {
          const parsed = JSON.parse(existingEntry.content);
          const existingAppointments = Array.isArray(parsed) ? parsed : [parsed];
          
          existingAppointments.splice(index, 1);
          
          if (existingAppointments.length === 0) {
            await saveEntry(dateString, '');
          } else {
            await saveEntry(dateString, JSON.stringify(existingAppointments));
          }
          
          toast.success('Appointment deleted successfully!');
          onSuccess?.();
        } catch (error) {
          console.error('Error deleting appointment:', error);
          toast.error('Failed to delete appointment');
        }
      }
    } catch (error) {
      toast.error('Failed to delete appointment');
      console.error('Error deleting appointment:', error);
    }
  };

  if (!selectedDate) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Appointments for {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <AppointmentList
            rentals={appointments?.rentals}
            calendarAppointments={appointments?.calendar}
            onDeleteAppointment={handleDeleteAppointment}
          />
          
          <AddAppointmentForm
            selectedDate={selectedDate}
            onSuccess={() => onSuccess?.()}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentDetailsDialog;
