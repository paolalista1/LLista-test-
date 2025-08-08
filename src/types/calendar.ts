
export interface CalendarEntry {
  id?: string;
  date: string;
  content: string;
  reminded?: boolean;
}

export interface CalendarAppointment {
  time?: string;
  dress?: string;
  activity?: string;
  person?: string;
  notes?: string;
  text?: string;
  reminded?: boolean;
}

export interface DayAppointments {
  rentals: import('@/hooks/useRentals').RentalWithDressName[];
  calendar: CalendarAppointment[];
}

export interface CalendarGridProps {
  weekDays: Date[];
  getAppointmentsForDay: (date: Date) => DayAppointments;
  selectedDate: Date | null;
  onDateClick: (date: Date) => void;
  refreshKey: number;
}
