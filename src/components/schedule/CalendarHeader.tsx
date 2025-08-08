
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { format, startOfWeek, endOfWeek } from 'date-fns';

interface CalendarHeaderProps {
  weekStart: Date;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  onToday: () => void;
  canGoNext?: boolean;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  weekStart,
  onPreviousWeek,
  onNextWeek,
  onToday,
  canGoNext = true
}) => {
  const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
  const today = new Date();
  const isCurrentWeek = 
    weekStart <= today && 
    today <= weekEnd;

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg border shadow-sm">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-gray-900">
          {format(weekStart, 'MMMM d')} - {format(weekEnd, 'MMMM d, yyyy')}
        </h2>
        {!isCurrentWeek && (
          <Button
            variant="outline"
            size="sm"
            onClick={onToday}
            className="text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            <Calendar className="h-4 w-4 mr-1" />
            Today
          </Button>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPreviousWeek}
          className="hover:bg-gray-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onNextWeek}
          disabled={!canGoNext}
          className="hover:bg-gray-50 disabled:opacity-50"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default CalendarHeader;
