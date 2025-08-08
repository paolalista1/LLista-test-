
import React from 'react';
import { RentalWithDressName } from '@/hooks/useRentals';
import { CalendarEntry } from '@/types/calendar';
import WeeklyCalendarView from './WeeklyCalendarView';
import QuickNotes from './QuickNotes';

interface ScheduleContentProps {
  rentals: RentalWithDressName[] | undefined;
  calendarEntries: Record<string, CalendarEntry>;
  isLoading: boolean;
  error: Error | null;
  onRentalUpdate: () => void;
}

const ScheduleContent: React.FC<ScheduleContentProps> = ({
  rentals,
  calendarEntries,
  isLoading,
  error,
  onRentalUpdate
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center p-12">
        <div className="text-slate-600">Loading schedule...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 p-6 bg-red-50 rounded-lg border border-red-200">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <QuickNotes />
      <WeeklyCalendarView
        rentals={rentals}
        calendarEntries={calendarEntries}
        onRentalUpdate={onRentalUpdate}
      />
    </div>
  );
};

export default ScheduleContent;
