
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, Package, User, DollarSign, ArrowLeft, Bell } from 'lucide-react';
import confetti from 'canvas-confetti';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface DamageTrackingButtonsProps {
  damageId: string;
  onUpdate?: () => void;
}

interface TrackingState {
  ownerAlerted: boolean;
  takenToService: boolean;
  paidByRenter: boolean;
  pickedUp: boolean;
  returnedToOwner: boolean;
}

const DamageTrackingButtons: React.FC<DamageTrackingButtonsProps> = ({ damageId, onUpdate }) => {
  const queryClient = useQueryClient();
  const [trackingState, setTrackingState] = useState<TrackingState>({
    ownerAlerted: false,
    takenToService: false,
    paidByRenter: false,
    pickedUp: false,
    returnedToOwner: false,
  });

  // Load tracking state from database on component mount
  useEffect(() => {
    const loadDamageState = async () => {
      try {
        const { data, error } = await supabase
          .from('damages')
          .select('owner_alerted, taken_to_service, paid_by_renter, picked_up, returned_to_owner')
          .eq('id', damageId)
          .single();

        if (error) {
          console.error('Error loading damage state:', error);
        } else if (data) {
          setTrackingState({
            ownerAlerted: data.owner_alerted || false,
            takenToService: data.taken_to_service || false,
            paidByRenter: data.paid_by_renter || false,
            pickedUp: data.picked_up || false,
            returnedToOwner: data.returned_to_owner || false,
          });
        }
      } catch (error) {
        console.error('Error loading damage state:', error);
      }
    };

    loadDamageState();
  }, [damageId]);

  // Update database when state changes
  useEffect(() => {
    const updateDatabase = async () => {
      try {
        const { error } = await supabase
          .from('damages')
          .update({
            owner_alerted: trackingState.ownerAlerted,
            taken_to_service: trackingState.takenToService,
            paid_by_renter: trackingState.paidByRenter,
            picked_up: trackingState.pickedUp,
            returned_to_owner: trackingState.returnedToOwner,
          })
          .eq('id', damageId);

        if (error) {
          console.error('Error updating damage status:', error);
        } else {
          // Invalidate queries to refresh the UI
          await queryClient.invalidateQueries({ queryKey: ['damages'] });
          if (onUpdate) {
            onUpdate();
          }
        }
      } catch (error) {
        console.error('Error updating damage status:', error);
      }
    };

    updateDatabase();
  }, [trackingState, damageId, queryClient, onUpdate]);

  const toggleState = (key: keyof TrackingState) => {
    setTrackingState(prev => {
      const newState = { ...prev, [key]: !prev[key] };
      
      // Trigger confetti when marking something as complete
      if (newState[key]) {
        confetti({
          particleCount: 50,
          spread: 45,
          origin: { y: 0.6 },
          colors: ['#10B981', '#059669', '#047857']
        });
        
        // Special confetti for completion
        if (key === 'returnedToOwner' && newState[key]) {
          setTimeout(() => {
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#10B981', '#059669', '#047857', '#065F46']
            });
          }, 300);
          toast.success('Damage case completed! Moving to completed section.');
        }
      }
      
      return newState;
    });
  };

  const buttonConfig = [
    {
      key: 'ownerAlerted' as keyof TrackingState,
      label: 'Owner Alerted',
      icon: Bell,
      description: 'Owner has been notified of damage',
      color: 'bg-blue-400 hover:bg-blue-500'
    },
    {
      key: 'takenToService' as keyof TrackingState,
      label: 'Taken to Service',
      icon: Package,
      description: 'Taken to seamstress/dry cleaner',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      key: 'paidByRenter' as keyof TrackingState,
      label: 'Renter Paid',
      icon: DollarSign,
      description: 'Renter has paid for repairs',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      key: 'pickedUp' as keyof TrackingState,
      label: 'Picked Up',
      icon: User,
      description: 'Picked up from service',
      color: 'bg-blue-700 hover:bg-blue-800'
    },
    {
      key: 'returnedToOwner' as keyof TrackingState,
      label: 'Returned to Owner',
      icon: ArrowLeft,
      description: 'Returned to dress owner',
      color: 'bg-blue-800 hover:bg-blue-900'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
      {buttonConfig.map(({ key, label, icon: Icon, description, color }) => {
        const isCompleted = trackingState[key];
        return (
          <Button
            key={key}
            variant={isCompleted ? "default" : "outline"}
            size="sm"
            onClick={() => toggleState(key)}
            className={`${isCompleted 
              ? "bg-green-600 hover:bg-green-700 text-white border-green-600" 
              : `${color} text-white border-${color.split('-')[1]}-600`
            } transition-all duration-200 text-xs p-2 h-auto flex flex-col items-center gap-1`}
            title={description}
          >
            <Icon className="h-3 w-3" />
            <span className="text-xs leading-tight text-center">{label}</span>
            {isCompleted && <CheckCircle className="h-2 w-2" />}
          </Button>
        );
      })}
    </div>
  );
};

export default DamageTrackingButtons;
