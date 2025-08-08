
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { RentalWithDressName } from '@/hooks/useRentals';

interface EditRentalDialogProps {
  rental: RentalWithDressName;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

const EditRentalDialog: React.FC<EditRentalDialogProps> = ({
  rental,
  isOpen,
  onClose,
  onUpdate
}) => {
  const [renterName, setRenterName] = useState(rental.renter_name);
  const [startDate, setStartDate] = useState(rental.rental_start_date);
  const [endDate, setEndDate] = useState(rental.rental_end_date);
  const [status, setStatus] = useState(rental.status);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSave = async () => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('rentals')
        .update({
          renter_name: renterName,
          rental_start_date: startDate,
          rental_end_date: endDate,
          status: status,
          updated_at: new Date().toISOString()
        })
        .eq('id', rental.id);

      if (error) throw error;

      toast.success('Rental updated successfully!');
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Error updating rental:', error);
      toast.error('Failed to update rental');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Edit Rental Details</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Renter Name</Label>
            <Input
              value={renterName}
              onChange={(e) => setRenterName(e.target.value)}
              placeholder="Enter renter name"
            />
          </div>
          
          <div className="space-y-2">
            <Label>Start Date</Label>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label>End Date</Label>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isUpdating}>
              {isUpdating ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditRentalDialog;
