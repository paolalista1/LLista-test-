
import React from 'react';
import { Calendar, User, Package, Clock, FileText } from 'lucide-react';
import { CalendarAppointment } from '@/types/calendar';
import { getActivityColor } from '../utils/appointmentUtils';

interface CalendarAppointmentCardProps {
  appointment: CalendarAppointment;
  compact?: boolean;
  expanded?: boolean;
}

const CalendarAppointmentCard: React.FC<CalendarAppointmentCardProps> = ({
  appointment,
  compact = false,
  expanded = false
}) => {
  const displayText = appointment.text || '';
  const time = appointment.time || '';
  const person = appointment.person || '';
  const activity = appointment.activity || '';
  const dress = appointment.dress || '';
  const notes = appointment.notes || '';

  // Use nature-inspired colors for calendar appointments
  const cardClasses = activity 
    ? getActivityColor(activity).replace('bg-purple', 'bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200')
    : 'bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200';

  if (expanded) {
    return (
      <div className={`${cardClasses} rounded-lg p-4 text-sm shadow-soft hover:shadow-nature transition-all duration-200`}>
        {displayText ? (
          // Handle text-based appointments
          <div className="space-y-2">
            <div className="font-semibold text-secondary-900">{displayText}</div>
            {time && (
              <div className="flex items-center gap-2 text-xs text-secondary-700">
                <Clock className="h-3 w-3" />
                <span>{time}</span>
              </div>
            )}
          </div>
        ) : (
          // Handle structured appointments
          <div className="space-y-2">
            {dress && (
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-secondary-100 rounded-lg">
                  <Package className="h-3 w-3 text-secondary-700" />
                </div>
                <span className="font-semibold text-secondary-900">{dress}</span>
              </div>
            )}
            
            {activity && (
              <div className="flex items-center gap-2">
                <Calendar className="h-3 w-3 text-secondary-700" />
                <span className="capitalize font-medium text-secondary-800">{activity}</span>
              </div>
            )}
            
            {person && (
              <div className="flex items-center gap-2">
                <User className="h-3 w-3 text-secondary-700" />
                <span className="text-secondary-700">{person}</span>
              </div>
            )}
            
            {time && (
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3 text-secondary-700" />
                <span className="text-secondary-700">{time}</span>
              </div>
            )}
            
            {notes && (
              <div className="flex items-start gap-2">
                <FileText className="h-3 w-3 mt-0.5 text-secondary-700" />
                <span className="text-xs text-secondary-600">{notes}</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`${cardClasses} rounded-lg p-3 shadow-soft hover:shadow-nature transition-all duration-200 ${compact ? 'text-xs' : 'text-sm'}`}>
      {displayText ? (
        // Handle text-based appointments
        <div>
          <div className="font-medium truncate text-secondary-900">{displayText}</div>
          {time && (
            <div className="flex items-center gap-1 text-xs mt-1 text-secondary-700">
              <Clock className="h-2 w-2" />
              <span>{time}</span>
            </div>
          )}
        </div>
      ) : (
        // Handle structured appointments
        <>
          {dress && (
            <div className="font-medium truncate mb-1 text-secondary-900">{dress}</div>
          )}
          {activity && (
            <div className="text-xs capitalize text-secondary-700">{activity}</div>
          )}
          {person && (
            <div className="flex items-center gap-1 text-xs text-secondary-700">
              <User className="h-2 w-2" />
              <span className="truncate">{person}</span>
            </div>
          )}
          {time && (
            <div className="flex items-center gap-1 text-xs text-secondary-700">
              <Clock className="h-2 w-2" />
              <span>{time}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CalendarAppointmentCard;
