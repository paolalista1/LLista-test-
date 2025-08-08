
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useQuery } from '@tanstack/react-query';
import { checkDateConflicts, ConflictInfo } from '@/utils/rentalConflicts';
import { DressRequestWithDress } from '@/types/rentalRequests';
import ConflictWarningCard from './ConflictWarningCard';
import RentalForm from './RentalForm';

interface CreateRentalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  prefilledRequest?: DressRequestWithDress;
}

const fetchDresses = async () => {
  const { data, error } = await supabase
    .from('dresses')
    .select('id, dress_number, rent_price, dress_owner, color, length, type')
    .order('dress_number');
  
  if (error) throw new Error(error.message);
  return data || [];
};

const CreateRentalDialog: React.FC<CreateRentalDialogProps> = ({
  isOpen,
  onClose,
  onSuccess,
  prefilledRequest
}) => {
  const [dressId, setDressId] = useState('');
  const [renterName, setRenterName] = useState('');
  const [rentalDate, setRentalDate] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [conflictInfo, setConflictInfo] = useState<ConflictInfo>({ 
    hasConflict: false, 
    conflictType: '', 
    conflictDetails: '' 
  });
  const [userWantsToOverride, setUserWantsToOverride] = useState(false);

  const { data: dresses = [], isLoading } = useQuery({
    queryKey: ['dresses-for-rental'],
    queryFn: fetchDresses,
  });

  // Pre-populate form when converting from request
  useEffect(() => {
    if (prefilledRequest && isOpen) {
      setDressId(prefilledRequest.dress_id);
      setRenterName(prefilledRequest.customer_name);
      setRentalDate(prefilledRequest.preferred_rental_date);
    }
  }, [prefilledRequest, isOpen]);

  // Transform data to match expected interface
  const transformedDresses = dresses.map(dress => ({
    id: dress.id,
    name: `Dress #${dress.dress_number}`,
    price: dress.rent_price || 0,
    owner_name: dress.dress_owner || 'Unknown',
    color: dress.color,
    length: dress.length,
    type: dress.type
  }));

  const handleDateChange = async (newDate: string) => {
    setRentalDate(newDate);
    setConflictInfo({ hasConflict: false, conflictType: '', conflictDetails: '' });
    setUserWantsToOverride(false);
    
    if (dressId && newDate) {
      try {
        console.log('Checking for conflicts after date change...');
        const conflicts = await checkDateConflicts(dressId, newDate);
        setConflictInfo(conflicts);
      } catch (error) {
        console.error('Error checking conflicts:', error);
      }
    }
  };

  const handleDressChange = async (newDressId: string) => {
    setDressId(newDressId);
    setConflictInfo({ hasConflict: false, conflictType: '', conflictDetails: '' });
    setUserWantsToOverride(false);
    
    if (newDressId && rentalDate) {
      try {
        console.log('Checking for conflicts after dress change...');
        const conflicts = await checkDateConflicts(newDressId, rentalDate);
        setConflictInfo(conflicts);
      } catch (error) {
        console.error('Error checking conflicts:', error);
      }
    }
  };

  const handleCreate = async () => {
    if (!dressId || !renterName || !rentalDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Block same-day conflicts unless user explicitly overrides
    if (conflictInfo.hasConflict && conflictInfo.conflictType === 'same-day' && !userWantsToOverride) {
      return;
    }

    setIsCreating(true);
    try {
      const rentalData: any = {
        dress_id: dressId,
        renter_name: renterName,
        rental_start_date: rentalDate,
        rental_end_date: rentalDate,
        status: 'pending'
      };

      // If converted from approved request, auto-complete owner confirmation
      if (prefilledRequest && prefilledRequest.request_status === 'approved') {
        rentalData.confirmed_with_owner = true;
      }

      const { error } = await supabase
        .from('rentals')
        .insert(rentalData);

      if (error) throw error;

      const successMessage = prefilledRequest 
        ? '✅ Rental created - Owner confirmation pre-completed'
        : 'Rental created successfully!';
      
      toast.success(successMessage);
      onSuccess();
      
      // Reset form
      setDressId('');
      setRenterName('');
      setRentalDate('');
      setConflictInfo({ hasConflict: false, conflictType: '', conflictDetails: '' });
      setUserWantsToOverride(false);
    } catch (error) {
      console.error('Error creating rental:', error);
      toast.error('Failed to create rental');
    } finally {
      setIsCreating(false);
    }
  };

  const handleOverride = () => {
    console.log('User chose to override conflict');
    setUserWantsToOverride(true);
    if (conflictInfo.conflictType === 'consecutive') {
      setConflictInfo({ hasConflict: false, conflictType: '', conflictDetails: '' });
    }
    handleCreate();
  };

  const handleDismissWarning = () => {
    console.log('User dismissed warning');
    setConflictInfo({ hasConflict: false, conflictType: '', conflictDetails: '' });
    setUserWantsToOverride(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {prefilledRequest ? 'Convert Request to Rental' : 'Create New Rental'}
          </DialogTitle>
          <DialogDescription>
            {prefilledRequest 
              ? 'Converting approved request - owner confirmation will be pre-completed.'
              : 'Add a new rental booking for a dress.'
            }
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <ConflictWarningCard
            conflictInfo={conflictInfo}
            onOverride={handleOverride}
            onDismiss={handleDismissWarning}
          />

          <RentalForm
            dresses={transformedDresses}
            dressId={dressId}
            renterName={renterName}
            rentalDate={rentalDate}
            onDressChange={handleDressChange}
            onRenterNameChange={setRenterName}
            onRentalDateChange={handleDateChange}
            isLoading={isLoading}
          />
          
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreate} 
              disabled={isCreating || isLoading || (conflictInfo.hasConflict && conflictInfo.conflictType === 'same-day' && !userWantsToOverride)}
            >
              {isCreating ? 'Creating...' : prefilledRequest ? 'Convert to Rental' : 'Create Rental'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateRentalDialog;
