
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Clock, Package } from 'lucide-react';
import { RentalWithDressName } from '@/hooks/useRentals';
import { CalendarAppointment } from '@/types/calendar';
import { parseTimeForSorting } from '@/utils/timeUtils';
import AppointmentCard from '../AppointmentCard';

interface AppointmentListProps {
  rentals?: RentalWithDressName[];
  calendarAppointments?: CalendarAppointment[];
  onDeleteAppointment?: (index: number) => void;
}

const AppointmentList: React.FC<AppointmentListProps> = ({
  rentals = [],
  calendarAppointments = [],
  onDeleteAppointment
}) => {
  // Sort calendar appointments by time
  const sortedCalendarAppointments = [...calendarAppointments].sort((a, b) => {
    const timeA = parseTimeForSorting(a.time || '');
    const timeB = parseTimeForSorting(b.time || '');
    return timeA - timeB;
  });

  // Sort rentals by pickup time if available
  const sortedRentals = [...rentals].sort((a, b) => {
    if (a.pickup_time && b.pickup_time) {
      return new Date(a.pickup_time).getTime() - new Date(b.pickup_time).getTime();
    }
    if (a.pickup_time) return -1;
    if (b.pickup_time) return 1;
    return 0;
  });

  return (
    <div className="space-y-4">
      {/* Rental appointments */}
      {sortedRentals.length > 0 && (
        <div>
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <Package className="h-4 w-4" />
            Rental Events
          </h3>
          <div className="space-y-2">
            {sortedRentals.map((rental, idx) => (
              <AppointmentCard
                key={`rental-${rental.id}-${idx}`}
                type="rental"
                data={rental}
                expanded={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Calendar appointments */}
      {sortedCalendarAppointments.length > 0 && (
        <div>
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Calendar Appointments
          </h3>
          <div className="space-y-2">
            {sortedCalendarAppointments.map((appt, idx) => {
              const originalIndex = calendarAppointments.findIndex(original => 
                original === appt || 
                (original.time === appt.time && original.dress === appt.dress && original.person === appt.person)
              );
              
              return (
                <Card key={`calendar-${idx}`} className="p-3">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <AppointmentCard
                        type="calendar"
                        data={appt}
                        expanded={true}
                      />
                    </div>
                    {onDeleteAppointment && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDeleteAppointment(originalIndex)}
                        className="text-red-600 hover:text-red-800 shrink-0"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* No appointments message */}
      {sortedRentals.length === 0 && sortedCalendarAppointments.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No appointments scheduled for this day
        </div>
      )}
    </div>
  );
};

export default AppointmentList;
