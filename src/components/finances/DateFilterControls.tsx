
import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar, CalendarRange } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

type DateFilter = 'all' | 'this-week' | 'this-month' | 'last-month' | 'custom';

interface DateFilterControlsProps {
  dateFilter: DateFilter;
  setDateFilter: (filter: DateFilter) => void;
  customDateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  setCustomDateRange: (range: { from: Date | undefined; to: Date | undefined }) => void;
}

const DateFilterControls = ({
  dateFilter,
  setDateFilter,
  customDateRange,
  setCustomDateRange
}: DateFilterControlsProps) => {
  const getFilterButtonVariant = (filter: DateFilter) => {
    return dateFilter === filter ? 'default' : 'outline';
  };

  const handleCustomDateSelect = (range: { from: Date | undefined; to: Date | undefined } | undefined) => {
    if (range) {
      setCustomDateRange(range);
      if (range.from && range.to) {
        setDateFilter('custom');
      }
    }
  };

  const formatDateRange = () => {
    if (!customDateRange.from || !customDateRange.to) return 'Select dates';
    return `${format(customDateRange.from, 'MMM d')} - ${format(customDateRange.to, 'MMM d, yyyy')}`;
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Calendar className="h-4 w-4 text-slate-600" />
      <span className="text-sm text-slate-600 mr-2">Filter by:</span>
      <Button
        size="sm"
        variant={getFilterButtonVariant('all')}
        onClick={() => setDateFilter('all')}
      >
        All Time
      </Button>
      <Button
        size="sm"
        variant={getFilterButtonVariant('this-week')}
        onClick={() => setDateFilter('this-week')}
      >
        This Week
      </Button>
      <Button
        size="sm"
        variant={getFilterButtonVariant('this-month')}
        onClick={() => setDateFilter('this-month')}
      >
        This Month
      </Button>
      <Button
        size="sm"
        variant={getFilterButtonVariant('last-month')}
        onClick={() => setDateFilter('last-month')}
      >
        Last Month
      </Button>
      
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="sm"
            variant={getFilterButtonVariant('custom')}
            className={cn(
              "justify-start text-left font-normal",
              !customDateRange.from && "text-muted-foreground"
            )}
          >
            <CalendarRange className="mr-2 h-4 w-4" />
            {formatDateRange()}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-white shadow-lg border" align="start">
          <CalendarComponent
            initialFocus
            mode="range"
            defaultMonth={customDateRange.from}
            selected={{
              from: customDateRange.from,
              to: customDateRange.to,
            }}
            onSelect={handleCustomDateSelect}
            numberOfMonths={2}
            className="p-4 pointer-events-auto"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default DateFilterControls;
