
import React, { useState, useEffect } from 'react';
import { startOfWeek, addDays, addWeeks, subWeeks } from 'date-fns';
import { RentalWithDressName } from '@/hooks/useRentals';
import { useCalendarAppointments } from '@/hooks/useCalendarAppointments';
import { useCalendarEntries } from '@/hooks/useCalendarEntries';
import { CalendarEntry } from '@/types/calendar';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import AppointmentDetailsDialog from './AppointmentDetailsDialog';

interface WeeklyCalendarViewProps {
  rentals: RentalWithDressName[] | undefined;
  calendarEntries: Record<string, CalendarEntry>;
  onRentalUpdate?: () => void;
}

const WeeklyCalendarView: React.FC<WeeklyCalendarViewProps> = ({ 
  rentals, 
  calendarEntries: propCalendarEntries,
  onRentalUpdate
}) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Use the calendar entries hook to get fresh data
  const { entries: calendarEntries, refetch: refetchCalendarEntries } = useCalendarEntries();

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const { getAppointmentsForDay } = useCalendarAppointments(rentals, calendarEntries);

  // Allow navigation up to 6 months in advance
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 6);

  const goToPreviousWeek = () => setCurrentWeek(prev => subWeeks(prev, 1));
  const goToNextWeek = () => {
    const nextWeek = addWeeks(currentWeek, 1);
    // Allow navigation up to 6 months ahead
    if (nextWeek <= maxDate) {
      setCurrentWeek(nextWeek);
    }
  };
  const goToToday = () => setCurrentWeek(new Date());

  const handleDateClick = (date: Date) => {
    console.log('Date clicked:', date);
    setSelectedDate(date);
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setSelectedDate(null);
  };

  const handleAppointmentSuccess = async () => {
    console.log('Appointment success, refreshing calendar data...');
    // Refetch calendar entries to get the latest data
    await refetchCalendarEntries();
    // Force re-render with a new key
    setRefreshKey(prev => prev + 1);
    // Also trigger rental update if provided
    onRentalUpdate?.();
  };

  // Force re-render when calendar entries change
  useEffect(() => {
    console.log('Calendar entries changed, forcing refresh');
    setRefreshKey(prev => prev + 1);
  }, [calendarEntries]);

  const selectedDateAppointments = selectedDate ? getAppointmentsForDay(selectedDate) : null;

  return (
    <div className="space-y-4">
      <CalendarHeader
        weekStart={weekStart}
        onPreviousWeek={goToPreviousWeek}
        onNextWeek={goToNextWeek}
        onToday={goToToday}
        canGoNext={addWeeks(currentWeek, 1) <= maxDate}
      />

      <CalendarGrid
        weekDays={weekDays}
        getAppointmentsForDay={getAppointmentsForDay}
        selectedDate={selectedDate}
        onDateClick={handleDateClick}
        refreshKey={refreshKey}
      />

      <AppointmentDetailsDialog
        selectedDate={selectedDate}
        appointments={selectedDateAppointments}
        isOpen={isDialogOpen}
        onClose={handleDialogClose}
        onSuccess={handleAppointmentSuccess}
      />
    </div>
  );
};

export default WeeklyCalendarView;
