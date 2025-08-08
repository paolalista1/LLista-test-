
import { useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

export const useMilestoneTracking = (totalRentals: number) => {
  const [lastCelebratedMilestone, setLastCelebratedMilestone] = useLocalStorage('lastCelebratedMilestone', 0);
  const [showMilestonePopup, setShowMilestonePopup] = useState(false);
  const [currentMilestone, setCurrentMilestone] = useState(0);

  useEffect(() => {
    // Calculate the current milestone (rounds down to nearest 50)
    const milestone = Math.floor(totalRentals / 50) * 50;
    
    // Check if we've hit a new milestone that we haven't celebrated yet
    if (milestone > 0 && milestone > lastCelebratedMilestone && totalRentals >= milestone) {
      setCurrentMilestone(totalRentals);
      setShowMilestonePopup(true);
      setLastCelebratedMilestone(milestone);
      
      // Trigger confetti celebration
      confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#98fb98']
      });
      
      // Also show a toast
      toast.success(`🎉 ${totalRentals} RENTALS! You're absolutely amazing!`, {
        duration: 5000,
      });
    }
  }, [totalRentals, lastCelebratedMilestone, setLastCelebratedMilestone]);

  return {
    showMilestonePopup,
    currentMilestone,
    closeMilestonePopup: () => setShowMilestonePopup(false)
  };
};
