
import React, { useState } from 'react';
import { Package, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface InventoryHeaderProps {
  onAddDress: () => void;
  totalDresses: number;
  onInventoryUpdate: () => void;
}

const InventoryHeader: React.FC<InventoryHeaderProps> = ({ onAddDress, totalDresses, onInventoryUpdate }) => {
  const [isClearing, setIsClearing] = useState(false);

  const handleClearInventory = async () => {
    setIsClearing(true);
    try {
      // Delete related records first to avoid foreign key constraint violations
      
      // Delete founder_profits that reference rentals which reference dresses
      const { error: founderProfitsError } = await supabase
        .from('founder_profits')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

      if (founderProfitsError) {
        console.error('Error deleting founder profits:', founderProfitsError);
        // Continue anyway as this might not exist
      }

      // Delete damages that reference dresses
      const { error: damagesError } = await supabase
        .from('damages')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

      if (damagesError) {
        console.error('Error deleting damages:', damagesError);
        // Continue anyway as this might not exist
      }

      // Delete owner_requests that reference dresses
      const { error: ownerRequestsError } = await supabase
        .from('owner_requests')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

      if (ownerRequestsError) {
        console.error('Error deleting owner requests:', ownerRequestsError);
        // Continue anyway as this might not exist
      }

      // Delete rentals that reference dresses
      const { error: rentalsError } = await supabase
        .from('rentals')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

      if (rentalsError) {
        console.error('Error deleting rentals:', rentalsError);
        // Continue anyway as this might not exist
      }

      // Finally delete all dresses
      const { error: dressesError } = await supabase
        .from('dresses')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all records

      if (dressesError) throw dressesError;

      toast.success('All inventory and related records cleared successfully');
      onInventoryUpdate();
    } catch (error) {
      console.error('Error clearing inventory:', error);
      toast.error('Failed to clear inventory');
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-3">
        <Package className="h-8 w-8 text-secondary" />
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">
            Dress Inventory
          </h1>
          <p className="text-slate-600 mt-1">
            {totalDresses} dress{totalDresses !== 1 ? 'es' : ''} in inventory
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        {totalDresses > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" disabled={isClearing}>
                <Trash2 className="mr-2 h-4 w-4" />
                Clear All
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear All Dresses</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all {totalDresses} dresses from your inventory and all related records (rentals, damages, etc.). 
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleClearInventory}>
                  Yes, clear all dresses
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}

        <Button 
          onClick={onAddDress}
          className="shadow-soft hover:shadow-nature transition-all duration-200"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Dress
        </Button>
      </div>
    </div>
  );
};

export default InventoryHeader;
