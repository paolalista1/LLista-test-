
import React from 'react';
import { Calendar, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ScheduleHeaderProps {
  onClearAllCalendar: () => void;
}

const ScheduleHeader: React.FC<ScheduleHeaderProps> = ({ onClearAllCalendar }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-3">
        <Calendar className="h-8 w-8 text-secondary" />
        <h1 className="text-3xl font-display font-bold text-slate-900">
          Rental Schedule
        </h1>
      </div>
      <div className="flex gap-3">
        <Button 
          variant="outline" 
          onClick={onClearAllCalendar}
          className="shadow-soft hover:shadow-nature transition-all duration-200 border-secondary-200 hover:border-secondary-400 hover:bg-secondary-50"
        >
          <Trash2 className="mr-2 h-4 w-4" /> 
          Clear All Calendar
        </Button>
      </div>
    </div>
  );
};

export default ScheduleHeader;
