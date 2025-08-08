
import React from 'react';
import { useScheduleState } from '@/hooks/useScheduleState';
import ScheduleHeader from '@/components/schedule/ScheduleHeader';
import ScheduleContent from '@/components/schedule/ScheduleContent';
import ScheduleModals from '@/components/schedule/ScheduleModals';

const Schedule = () => {
  const {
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
  } = useScheduleState();

  // Simple function to handle clear all calendar - can be implemented later if needed
  const handleClearAllCalendar = () => {
    console.log('Clear all calendar functionality can be implemented if needed');
  };
  
  return (
    <div className="w-full py-6 px-8 text-base">
      <ScheduleHeader onClearAllCalendar={handleClearAllCalendar} />

      <ScheduleContent
        rentals={rentals}
        calendarEntries={calendarEntries}
        isLoading={isLoading}
        error={error}
        onRentalUpdate={refetchRentals}
      />

      <ScheduleModals
        showMilestonePopup={showMilestonePopup}
        onCloseMilestone={closeMilestonePopup}
        currentMilestone={currentMilestone}
        isWatchlistOpen={isWatchlistOpen}
        onCloseWatchlist={() => setIsWatchlistOpen(false)}
      />
    </div>
  );
};

export default Schedule;
