
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Combine } from 'lucide-react';
import { consolidateFounderProfits } from '@/utils/founderProfitConsolidation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

const ConsolidationButton = () => {
  const [isConsolidating, setIsConsolidating] = useState(false);
  const queryClient = useQueryClient();

  const handleConsolidation = async () => {
    setIsConsolidating(true);
    try {
      await consolidateFounderProfits();
      
      // Refresh the data
      queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
      queryClient.invalidateQueries({ queryKey: ['finances'] });
      
      toast.success('Founder profits have been consolidated successfully!');
      
      // Refresh the page to ensure all data is updated
      setTimeout(() => {
        window.location.reload();
      }, 1000);
      
    } catch (error) {
      console.error('Consolidation failed:', error);
      toast.error('Failed to consolidate profits. Please try again.');
    } finally {
      setIsConsolidating(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Combine className="h-4 w-4" />
          Consolidate Historical Data
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Consolidate Founder Profits</AlertDialogTitle>
          <AlertDialogDescription>
            This will consolidate all existing founder profit entries into single totaled entries 
            dated April 2025 for each founder. This action will replace all current individual 
            profit records with consolidated totals.
            <br /><br />
            <strong>This action cannot be undone.</strong>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleConsolidation}
            disabled={isConsolidating}
          >
            {isConsolidating ? 'Consolidating...' : 'Consolidate'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConsolidationButton;
