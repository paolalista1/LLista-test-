
import { supabase } from '@/integrations/supabase/client';

export interface ConflictInfo {
  hasConflict: boolean;
  conflictType: 'same-day' | 'consecutive' | '';
  conflictDetails: string;
}

export const checkDateConflicts = async (dressId: string, rentalDate: string): Promise<ConflictInfo> => {
  const { data, error } = await supabase
    .from('rentals')
    .select('rental_start_date, rental_end_date, renter_name')
    .eq('dress_id', dressId)
    .neq('status', 'cancelled');

  if (error) throw new Error(error.message);

  const selectedDate = new Date(rentalDate);
  const selectedDateStr = selectedDate.toISOString().split('T')[0];

  console.log('Checking conflicts for date:', selectedDateStr);
  console.log('Existing rentals:', data);

  const conflicts: ConflictInfo = {
    hasConflict: false,
    conflictType: '',
    conflictDetails: ''
  };

  data?.forEach(rental => {
    const startDateStr = rental.rental_start_date;
    const endDateStr = rental.rental_end_date;
    
    console.log('Checking against rental:', rental.renter_name, 'from', startDateStr, 'to', endDateStr);
    
    // Check for same day conflict (exact overlap)
    if (selectedDateStr >= startDateStr && selectedDateStr <= endDateStr) {
      conflicts.hasConflict = true;
      conflicts.conflictType = 'same-day';
      conflicts.conflictDetails = `This dress is already booked for ${rental.renter_name} on ${selectedDateStr}`;
      console.log('Same day conflict found');
      return;
    }
    
    // Check for consecutive day conflicts
    const selectedTime = selectedDate.getTime();
    const startTime = new Date(startDateStr).getTime();
    const endTime = new Date(endDateStr).getTime();
    const dayInMs = 24 * 60 * 60 * 1000;
    
    // Check if selected date is day before rental starts
    if (selectedTime === startTime - dayInMs) {
      conflicts.hasConflict = true;
      conflicts.conflictType = 'consecutive';
      conflicts.conflictDetails = `Rental for ${rental.renter_name} starts the next day (${startDateStr})`;
      console.log('Day before conflict found');
    }
    
    // Check if selected date is day after rental ends
    if (selectedTime === endTime + dayInMs) {
      conflicts.hasConflict = true;
      conflicts.conflictType = 'consecutive';
      conflicts.conflictDetails = `Rental for ${rental.renter_name} ends the previous day (${endDateStr})`;
      console.log('Day after conflict found');
    }
  });

  console.log('Final conflicts:', conflicts);
  return conflicts;
};
