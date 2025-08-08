
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { RentalWithDressName } from './useRentals';

const TASK_STEPS = [
  { id: 'confirm_with_owner', label: 'Confirm with Owner', field: 'confirmed_with_owner' },
  { id: 'get_from_owner', label: 'Get from Owner', field: 'got_from_owner' },
  { id: 'give_to_renter', label: 'Give to Renter', field: 'gave_to_renter' },
  { id: 'pay_owner', label: 'Pay Owner', field: 'paid_owner' },
  { id: 'pay_company', label: 'Pay Company', field: 'paid_company' },
  { id: 'get_from_renter', label: 'Get from Renter', field: 'got_from_renter' },
  { id: 'return_to_owner', label: 'Return to Owner', field: 'returned_to_owner' }
];

export const useRentalTasks = (rental: RentalWithDressName, onUpdate: () => void) => {
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const toggleTask = async (field: string) => {
    setIsUpdating(field);
    try {
      const currentValue = (rental as any)[field] || false;
      const newValue = !currentValue;
      
      const { error } = await supabase
        .from('rentals')
        .update({ [field]: newValue })
        .eq('id', rental.id);

      if (error) throw error;

      // Trigger confetti when marking something as complete
      if (newValue) {
        confetti({
          particleCount: 50,
          spread: 45,
          origin: { y: 0.6 },
          colors: ['#10B981', '#059669', '#047857']
        });
      }

      // Handle payment task completions
      if (field === 'paid_company' && newValue) {
        queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
        queryClient.invalidateQueries({ queryKey: ['finances'] });
        toast.success('💰 Company payment recorded! Founder profits updated.');
      }

      if (field === 'paid_owner' && newValue) {
        queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
        queryClient.invalidateQueries({ queryKey: ['finances'] });
        toast.success('💰 Owner payment recorded! Founder profits updated.');
      }

      // Check if all tasks are completed
      const allTasksCompleted = TASK_STEPS.every(step => {
        if (step.field === field) return newValue;
        return (rental as any)[step.field] || false;
      });

      // If all tasks completed, mark rental as completed
      if (allTasksCompleted) {
        await supabase
          .from('rentals')
          .update({ status: 'completed' })
          .eq('id', rental.id);
          
        // Big celebration confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10B981', '#059669', '#047857', '#065F46', '#FFD700', '#FFA500']
        });
        
        setTimeout(() => {
          confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
          });
          confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
          });
        }, 250);
        
        toast.success('🎉 Rental completed! Amazing work!');
      } else if (field !== 'paid_company' && field !== 'paid_owner') {
        toast.success('Task updated successfully');
      }

      onUpdate();
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task');
    } finally {
      setIsUpdating(null);
    }
  };

  const completedTasks = TASK_STEPS.filter(step => (rental as any)[step.field]).length;
  const progress = (completedTasks / TASK_STEPS.length) * 100;

  return {
    toggleTask,
    isUpdating,
    completedTasks,
    progress,
    taskSteps: TASK_STEPS
  };
};
