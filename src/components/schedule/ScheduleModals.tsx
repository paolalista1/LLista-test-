
import React from 'react';
import MilestoneCelebrationDialog from './MilestoneCelebrationDialog';
import CustomerWatchlist from './CustomerWatchlist';

interface ScheduleModalsProps {
  showMilestonePopup: boolean;
  onCloseMilestone: () => void;
  currentMilestone: number | null;
  isWatchlistOpen: boolean;
  onCloseWatchlist: () => void;
}

const ScheduleModals: React.FC<ScheduleModalsProps> = ({
  showMilestonePopup,
  onCloseMilestone,
  currentMilestone,
  isWatchlistOpen,
  onCloseWatchlist
}) => {
  return (
    <>
      {/* Milestone celebration popup */}
      <MilestoneCelebrationDialog
        isOpen={showMilestonePopup}
        onClose={onCloseMilestone}
        milestone={currentMilestone}
      />

      {/* Secret customer watchlist */}
      <CustomerWatchlist
        isOpen={isWatchlistOpen}
        onClose={onCloseWatchlist}
      />

      {/* Secret hint (only visible in dev mode or when someone inspects) */}
      <div className="hidden">
        Psst... Try pressing Shift+B then Shift+P to access the secret customer intel!
      </div>
    </>
  );
};

export default ScheduleModals;
