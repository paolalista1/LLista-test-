
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import CalendarDayCell from './CalendarDayCell';
import { CalendarGridProps } from '@/types/calendar';

const CalendarGrid: React.FC<CalendarGridProps> = ({
  weekDays,
  getAppointmentsForDay,
  selectedDate,
  onDateClick,
  refreshKey
}) => {
  return (
    <Card key={refreshKey} className="overflow-hidden">
      <CardContent className="p-0">
        <div className="grid grid-cols-7 h-[1200px]">
          {weekDays.map((day) => {
            const appointments = getAppointmentsForDay(day);
            
            return (
              <CalendarDayCell
                key={day.toISOString()}
                day={day}
                rentals={appointments.rentals}
                calendarAppointments={appointments.calendar}
                isSelected={selectedDate ? day.getTime() === selectedDate.getTime() : false}
                onDateClick={onDateClick}
              />
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default CalendarGrid;
