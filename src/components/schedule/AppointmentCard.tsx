
import React from 'react';
import { RentalWithDressName } from '@/hooks/useRentals';
import { CalendarAppointment } from '@/types/calendar';
import RentalAppointmentCard from './components/RentalAppointmentCard';
import CalendarAppointmentCard from './components/CalendarAppointmentCard';

interface AppointmentCardProps {
  type: 'rental' | 'calendar';
  data: RentalWithDressName | CalendarAppointment;
  compact?: boolean;
  expanded?: boolean;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ 
  type, 
  data, 
  compact = false, 
  expanded = false
}) => {
  if (type === 'rental') {
    const rental = data as RentalWithDressName;
    return (
      <RentalAppointmentCard
        rental={rental}
        compact={compact}
        expanded={expanded}
      />
    );
  }

  // Calendar appointment
  const appointment = data as CalendarAppointment;
  return (
    <CalendarAppointmentCard
      appointment={appointment}
      compact={compact}
      expanded={expanded}
    />
  );
};

export default AppointmentCard;
