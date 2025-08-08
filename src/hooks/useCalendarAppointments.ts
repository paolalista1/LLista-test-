
import { RentalWithDressName } from './useRentals';
import { CalendarEntry, CalendarAppointment } from '@/types/calendar';
import { parseTimeForSorting } from '@/utils/timeUtils';

// Helper function to format date as local date string without timezone conversion
const formatDateForComparison = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const useCalendarAppointments = (
  rentals: RentalWithDressName[] | undefined,
  calendarEntries: Record<string, CalendarEntry>
) => {
  const getAppointmentsForDay = (date: Date) => {
    const dateString = formatDateForComparison(date);
    console.log('Getting appointments for date:', dateString, 'from input date:', date);
    
    // Filter rentals for this date
    const dayRentals = rentals?.filter(rental => {
      // Check if this date matches any rental event dates
      const rentalStartDate = formatDateForComparison(new Date(rental.rental_start_date + 'T00:00:00'));
      const rentalEndDate = formatDateForComparison(new Date(rental.rental_end_date + 'T00:00:00'));
      
      // Check pickup and dropoff dates
      const pickupDate = rental.pickup_time ? formatDateForComparison(new Date(rental.pickup_time)) : null;
      const dropoffDate = rental.drop_off_time ? formatDateForComparison(new Date(rental.drop_off_time)) : null;
      
      return rentalStartDate === dateString || 
             rentalEndDate === dateString || 
             pickupDate === dateString || 
             dropoffDate === dateString;
    }) || [];

    // Get calendar appointments for this date
    const calendarEntry = calendarEntries[dateString];
    let calendarAppointments: CalendarAppointment[] = [];
    
    if (calendarEntry?.content) {
      try {
        const parsed = JSON.parse(calendarEntry.content);
        calendarAppointments = Array.isArray(parsed) ? parsed : [parsed];
      } catch (error) {
        console.log('Error parsing calendar entry:', error);
        // Treat as simple text if JSON parsing fails
        calendarAppointments = [{
          text: calendarEntry.content,
          time: '',
          person: '',
          activity: '',
          dress: '',
          notes: ''
        }];
      }
    }

    // Sort calendar appointments by time
    calendarAppointments.sort((a, b) => {
      const timeA = parseTimeForSorting(a.time || '');
      const timeB = parseTimeForSorting(b.time || '');
      return timeA - timeB;
    });

    return {
      rentals: dayRentals,
      calendar: calendarAppointments
    };
  };

  return { getAppointmentsForDay };
};
