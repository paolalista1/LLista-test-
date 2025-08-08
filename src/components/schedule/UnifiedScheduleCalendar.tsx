
import React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format, startOfDay, eachDayOfInterval, isSameDay } from 'date-fns';
import { DayContent, DayContentProps } from 'react-day-picker';
import { RentalWithDressName } from '@/hooks/useRentals';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface UnifiedScheduleCalendarProps {
  rentals: RentalWithDressName[] | undefined;
  selectedDate: Date | undefined;
  onSelectDate: (date: Date | undefined) => void;
}

// Helper function to format date as local date string
const formatDateForComparison = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const UnifiedScheduleCalendar: React.FC<UnifiedScheduleCalendarProps> = ({ 
  rentals, 
  selectedDate, 
  onSelectDate 
}) => {
  const dayData = React.useMemo(() => {
    const data: Record<string, { 
      rentalEvents: number;
      dropoffs: number;
      pickups: number;
    }> = {};
    
    if (!rentals) return data;

    rentals.forEach(rental => {
      // Count rental days (the actual event dates) - parse as local dates
      const start = new Date(rental.rental_start_date + 'T00:00:00');
      const end = new Date(rental.rental_end_date + 'T00:00:00');
      const intervalDates = eachDayOfInterval({ start, end });
      
      intervalDates.forEach(date => {
        const dateString = formatDateForComparison(date);
        if (!data[dateString]) data[dateString] = { 
          rentalEvents: 0,
          dropoffs: 0,
          pickups: 0
        };
        data[dateString].rentalEvents += 1;
      });

      // Count dropoffs (pickup_time in the database)
      if (rental.pickup_time) {
        const dropoffDate = formatDateForComparison(new Date(rental.pickup_time));
        if (!data[dropoffDate]) data[dropoffDate] = { 
          rentalEvents: 0,
          dropoffs: 0,
          pickups: 0
        };
        data[dropoffDate].dropoffs += 1;
      }
      
      // Count pickups (drop_off_time in the database)
      if (rental.drop_off_time) {
        const pickupDate = formatDateForComparison(new Date(rental.drop_off_time));
        if (!data[pickupDate]) data[pickupDate] = { 
          rentalEvents: 0,
          dropoffs: 0,
          pickups: 0
        };
        data[pickupDate].pickups += 1;
      }
    });
    
    return data;
  }, [rentals]);
  
  const specialDays = React.useMemo(() => {
    return Object.keys(dayData).map(dateStr => {
      const [year, month, day] = dateStr.split('-').map(Number);
      return new Date(year, month - 1, day);
    });
  }, [dayData]);

  const CustomDayContent = (props: DayContentProps): JSX.Element => {
    const dateString = formatDateForComparison(props.date);
    const dayInfo = dayData[dateString];
    
    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center p-1">
        <DayContent {...props} />
        {dayInfo && (
          <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-0.5 text-xs">
            {dayInfo.rentalEvents > 0 && (
              <div className="bg-purple-600 text-white rounded px-1 py-0.5 text-center font-medium">
                {dayInfo.rentalEvents} Event{dayInfo.rentalEvents > 1 ? 's' : ''}
              </div>
            )}
            <div className="flex gap-0.5">
              {dayInfo.dropoffs > 0 && (
                <div className="bg-blue-600 text-white rounded px-1 py-0.5 flex-1 text-center">
                  {dayInfo.dropoffs} Drop
                </div>
              )}
              {dayInfo.pickups > 0 && (
                <div className="bg-red-600 text-white rounded px-1 py-0.5 flex-1 text-center">
                  {dayInfo.pickups} Pick
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rental Schedule Overview</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={onSelectDate}
          className={cn("p-3 pointer-events-auto w-full")}
          modifiers={{ hasEvents: specialDays }}
          modifiersStyles={{ 
            hasEvents: { 
              border: '2px solid hsl(var(--primary))',
              borderRadius: 'var(--radius)',
              backgroundColor: 'hsl(var(--primary) / 0.05)',
            }
          }}
          classNames={{
            day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
            day_today: "bg-accent text-accent-foreground",
            day: "h-12 w-full relative",
          }}
          components={{
            DayContent: CustomDayContent,
          }}
        />
        <div className="p-3 border-t text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-4 h-3 bg-purple-600 rounded"></span>
              <span>Rental Events</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3 bg-blue-600 rounded"></span>
              <span>Dropoffs</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3 bg-red-600 rounded"></span>
              <span>Pickups</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UnifiedScheduleCalendar;
