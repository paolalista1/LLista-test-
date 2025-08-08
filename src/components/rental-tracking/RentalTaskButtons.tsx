
import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, MessageSquare, Package, User, DollarSign, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { RentalWithDressName } from '@/hooks/useRentals';
import { useRentalTasks } from '@/hooks/useRentalTasks';

const TASK_ICONS = {
  confirmed_with_owner: MessageSquare,
  got_from_owner: Package,
  gave_to_renter: User,
  paid_owner: DollarSign,
  paid_company: DollarSign,
  got_from_renter: ArrowLeft,
  returned_to_owner: CheckCircle2
};

const TASK_COLORS = {
  confirmed_with_owner: 'bg-purple-500 hover:bg-purple-600',
  got_from_owner: 'bg-blue-500 hover:bg-blue-600',
  gave_to_renter: 'bg-blue-600 hover:bg-blue-700',
  paid_owner: 'bg-blue-700 hover:bg-blue-800',
  paid_company: 'bg-blue-800 hover:bg-blue-900',
  got_from_renter: 'bg-indigo-500 hover:bg-indigo-600',
  returned_to_owner: 'bg-indigo-600 hover:bg-indigo-700'
};

interface RentalTaskButtonsProps {
  rental: RentalWithDressName;
  onUpdate: () => void;
}

const RentalTaskButtons: React.FC<RentalTaskButtonsProps> = ({ rental, onUpdate }) => {
  const { toggleTask, isUpdating, completedTasks, progress, taskSteps } = useRentalTasks(rental, onUpdate);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium">Progress: {completedTasks}/{taskSteps.length}</p>
        <div className="w-32 bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {taskSteps.map((step) => {
          const isCompleted = (rental as any)[step.field] || false;
          const isLoading = isUpdating === step.field;
          const Icon = TASK_ICONS[step.field as keyof typeof TASK_ICONS];
          const colorClass = TASK_COLORS[step.field as keyof typeof TASK_COLORS];
          
          return (
            <Button
              key={step.id}
              variant={isCompleted ? "default" : "outline"}
              size="sm"
              onClick={() => toggleTask(step.field)}
              disabled={isLoading}
              className={`justify-start h-auto py-3 px-3 flex flex-col items-center gap-2 transition-all duration-200 ${
                isCompleted 
                  ? 'bg-green-600 hover:bg-green-700 border-green-600 shadow-lg' 
                  : `${colorClass} text-white`
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-xs text-center leading-tight">{step.label}</span>
              {isCompleted && (
                <CheckCircle className="h-3 w-3 mt-1" />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default RentalTaskButtons;
