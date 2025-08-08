
import React from 'react';
import { format, isSameDay } from 'date-fns';
import AppointmentCard from './AppointmentCard';
import { RentalWithDressName } from '@/hooks/useRentals';
import { CalendarAppointment } from '@/types/calendar';

interface CalendarDayCellProps {
  day: Date;
  rentals: RentalWithDressName[];
  calendarAppointments: CalendarAppointment[];
  isSelected: boolean;
  onDateClick: (date: Date) => void;
}

const CalendarDayCell: React.FC<CalendarDayCellProps> = ({
  day,
  rentals,
  calendarAppointments,
  isSelected,
  onDateClick
}) => {
  const totalAppointments = rentals.length + calendarAppointments.length;
  const hasAppointments = totalAppointments > 0;
  const isBusyDay = totalAppointments > 5;

  return (
    <div className="min-h-[1100px] flex flex-col border-r border-b border-gray-200">
      {/* Day header */}
      <div className={`p-2 border-b ${isSelected ? 'bg-blue-50' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="font-medium text-xs text-gray-600">{format(day, 'EEE')}</div>
          <div className={`text-lg font-semibold ${isSameDay(day, new Date()) ? 'text-blue-600' : 'text-gray-900'}`}>
            {format(day, 'd')}
          </div>
          {isBusyDay && (
            <div className="text-xs text-pink-600 font-medium mt-1">
              🌟 Busy Day! 🌟
            </div>
          )}
        </div>
      </div>
      
      {/* Day content */}
      <div 
        className={`flex-1 p-2 cursor-pointer transition-colors ${
          isSelected 
            ? 'bg-blue-50' 
            : 'hover:bg-gray-50/50'
        }`}
        onClick={() => onDateClick(day)}
      >
        {hasAppointments ? (
          <div className="space-y-2">
            {/* Show all rental appointments */}
            {rentals.map((rental, idx) => (
              <AppointmentCard 
                key={`rental-${rental.id}-${idx}`}
                type="rental" 
                data={rental}
                expanded
              />
            ))}
            
            {/* Show all calendar appointments */}
            {calendarAppointments.map((appt, idx) => (
              <AppointmentCard 
                key={`calendar-${day.toISOString()}-${idx}`}
                type="calendar" 
                data={appt}
                expanded
              />
            ))}
            
            {/* Busy day celebration message */}
            {isBusyDay && (
              <div className="text-xs text-pink-600 bg-pink-50 border border-pink-200 rounded-lg p-2 mt-2">
                <div className="font-medium text-center">🥂✨</div>
                <div className="text-center leading-tight">
                  We should probably have a drink (or ice cream) later to celebrate our fame and success and attractiveness. Cheers!
                </div>
              </div>
            )}
            
            {/* Click for more options */}
            <div className="text-xs text-gray-500 text-center mt-2 p-1 bg-gray-50 rounded border-dashed border border-gray-300">
              Click to add/edit appointments
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-400 text-sm text-center p-4 border-2 border-dashed border-gray-200 rounded-lg w-full">
              <div>No appointments</div>
              <div className="text-xs mt-1">Click to add</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarDayCell;
