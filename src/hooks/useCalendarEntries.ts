
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface CalendarEntry {
  id?: string;
  date: string;
  content: string;
  appointment_type?: string;
  person_name?: string;
  activity?: string;
  dress_info?: string;
  time_slot?: string;
  notes?: string;
  reminded?: boolean;
}

export const useCalendarEntries = () => {
  const [entries, setEntries] = useState<Record<string, CalendarEntry>>({});
  const [isLoading, setIsLoading] = useState(true);

  // Fetch calendar entries from Supabase
  const fetchEntries = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('calendar_entries')
        .select('*')
        .order('date', { ascending: true });
      
      if (error) throw error;
      
      // Convert array to record for easier lookup
      const entriesRecord: Record<string, CalendarEntry> = {};
      data?.forEach(entry => {
        entriesRecord[entry.date] = entry;
      });
      
      console.log('Fetched calendar entries:', entriesRecord);
      setEntries(entriesRecord);
    } catch (error) {
      console.error('Error fetching calendar entries:', error);
      toast.error('Failed to load calendar entries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  // Save entry to Supabase
  const saveEntry = async (date: string, content: string, structuredData?: {
    appointment_type?: string;
    person_name?: string;
    activity?: string;
    dress_info?: string;
    time_slot?: string;
    notes?: string;
    reminded?: boolean;
  }) => {
    try {
      console.log('Saving calendar entry:', { date, content, structuredData });
      const existingEntry = entries[date];
      
      const entryData = {
        date,
        content,
        appointment_type: structuredData?.appointment_type,
        person_name: structuredData?.person_name,
        activity: structuredData?.activity,
        dress_info: structuredData?.dress_info,
        time_slot: structuredData?.time_slot,
        notes: structuredData?.notes,
        reminded: structuredData?.reminded || false
      };
      
      if (existingEntry?.id) {
        // Update existing entry
        const { error } = await supabase
          .from('calendar_entries')
          .update(entryData)
          .eq('id', existingEntry.id);
          
        if (error) throw error;
        console.log('Updated existing entry');
      } else {
        // Create new entry
        const { error } = await supabase
          .from('calendar_entries')
          .insert([entryData]);
          
        if (error) throw error;
        console.log('Created new entry');
      }
      
      // Refetch all entries to get the latest data
      await fetchEntries();
      
      toast.success('Calendar entry saved');
    } catch (error) {
      console.error('Error saving entry:', error);
      toast.error('Failed to save entry');
    }
  };

  // Save appointment - simplified version
  const saveAppointment = async (date: string, appointment: {
    time: string;
    person: string;
    activity: string;
    dress: string;
    notes?: string;
    reminded?: boolean;
  }) => {
    try {
      console.log('Saving appointment:', { date, appointment });
      const dateString = date;
      const existingEntry = entries[dateString];
      let existingAppointments = [];
      
      // Parse existing content if it exists
      if (existingEntry?.content) {
        try {
          const parsed = JSON.parse(existingEntry.content);
          existingAppointments = Array.isArray(parsed) ? parsed : [parsed];
        } catch (error) {
          console.log('Error parsing existing appointments, treating as empty:', error);
          existingAppointments = [];
        }
      }
      
      // Add new appointment
      const newAppointment = {
        time: appointment.time,
        person: appointment.person,
        activity: appointment.activity,
        dress: appointment.dress,
        notes: appointment.notes || '',
        reminded: appointment.reminded || false
      };
      
      console.log('Adding new appointment:', newAppointment);
      existingAppointments.push(newAppointment);
      
      // Save the updated appointments array
      await saveEntry(dateString, JSON.stringify(existingAppointments), {
        appointment_type: 'appointment',
        person_name: newAppointment.person,
        activity: newAppointment.activity,
        dress_info: newAppointment.dress,
        time_slot: newAppointment.time,
        notes: newAppointment.notes,
        reminded: newAppointment.reminded
      });
      
      console.log('Appointment saved successfully');
      
    } catch (error) {
      console.error('Error saving appointment:', error);
      toast.error('Failed to save appointment');
      throw error;
    }
  };

  // Update reminder status for a specific appointment
  const updateAppointmentReminder = async (date: string, appointmentIndex: number, reminded: boolean) => {
    try {
      const dateString = date;
      const existingEntry = entries[dateString];
      
      if (existingEntry?.content) {
        try {
          const parsed = JSON.parse(existingEntry.content);
          const existingAppointments = Array.isArray(parsed) ? parsed : [parsed];
          
          if (existingAppointments[appointmentIndex]) {
            existingAppointments[appointmentIndex].reminded = reminded;
            
            // Update the entry with the modified appointments
            await saveEntry(dateString, JSON.stringify(existingAppointments), {
              appointment_type: 'appointment',
              person_name: existingAppointments[appointmentIndex].person,
              activity: existingAppointments[appointmentIndex].activity,
              dress_info: existingAppointments[appointmentIndex].dress,
              time_slot: existingAppointments[appointmentIndex].time,
              notes: existingAppointments[appointmentIndex].notes,
              reminded: reminded
            });
            
            toast.success(reminded ? 'Reminder marked as sent' : 'Reminder unmarked');
          }
        } catch (error) {
          console.error('Error updating reminder:', error);
          toast.error('Failed to update reminder');
        }
      }
    } catch (error) {
      console.error('Error updating appointment reminder:', error);
      toast.error('Failed to update reminder');
    }
  };

  return {
    entries,
    isLoading,
    saveEntry,
    saveAppointment,
    updateAppointmentReminder,
    refetch: fetchEntries
  };
};
