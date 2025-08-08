
import { useState, useEffect } from 'react';
import { useRentals } from '@/hooks/useRentals';
import { useCalendarEntries } from '@/hooks/useCalendarEntries';
import { useMilestoneTracking } from '@/hooks/useMilestoneTracking';
import { toast } from 'sonner';

export const useScheduleState = () => {
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [keySequence, setKeySequence] = useState<string[]>([]);

  const { data: rentals, isLoading, error, refetch: refetchRentals } = useRentals();
  const { entries: calendarEntries } = useCalendarEntries();
  
  // Track milestones for celebrations
  const totalRentals = rentals?.length || 0;
  const { showMilestonePopup, currentMilestone, closeMilestonePopup } = useMilestoneTracking(totalRentals);

  // Secret key combination: Shift + B + P (for Bean & P)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const newSequence = [...keySequence];
      
      if (event.shiftKey && event.key.toLowerCase() === 'b') {
        newSequence.push('b');
      } else if (event.shiftKey && event.key.toLowerCase() === 'p' && keySequence.includes('b')) {
        newSequence.push('p');
      } else {
        newSequence.length = 0;
      }
      
      setKeySequence(newSequence);
      
      if (newSequence.includes('b') && newSequence.includes('p') && newSequence.length === 2) {
        setIsWatchlistOpen(true);
        setKeySequence([]);
        toast.success('Secret customer intel activated!');
      }
      
      setTimeout(() => setKeySequence([]), 3000);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keySequence]);

  return {
    rentals,
    isLoading,
    error,
    refetchRentals,
    calendarEntries,
    isWatchlistOpen,
    setIsWatchlistOpen,
    showMilestonePopup,
    currentMilestone,
    closeMilestonePopup
  };
};
