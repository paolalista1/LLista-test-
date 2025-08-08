
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import EditRentalDialog from './EditRentalDialog';
import { RentalWithDressName } from '@/hooks/useRentals';

interface RentalActionsProps {
  rental: RentalWithDressName;
  onUpdate: () => void;
}

const RentalActions: React.FC<RentalActionsProps> = ({ rental, onUpdate }) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this rental?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('rentals')
        .delete()
        .eq('id', rental.id);

      if (error) throw error;

      toast.success('Rental deleted successfully');
      onUpdate();
    } catch (error) {
      console.error('Error deleting rental:', error);
      toast.error('Failed to delete rental');
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDelete} className="text-red-600">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Rental
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditRentalDialog
        rental={rental}
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
        onUpdate={onUpdate}
      />
    </>
  );
};

export default RentalActions;
