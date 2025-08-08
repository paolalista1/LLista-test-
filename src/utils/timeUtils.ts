
export const parseTimeForSorting = (timeStr: string): number => {
  if (!timeStr) return 0;
  
  const cleanTime = timeStr.toLowerCase().trim();
  let hours = 0;
  let minutes = 0;
  
  const timeMatch = cleanTime.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
  
  if (timeMatch) {
    hours = parseInt(timeMatch[1]);
    minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0;
    const ampm = timeMatch[3];
    
    if (ampm === 'pm' && hours !== 12) {
      hours += 12;
    } else if (ampm === 'am' && hours === 12) {
      hours = 0;
    }
  }
  
  return hours * 60 + minutes;
};
