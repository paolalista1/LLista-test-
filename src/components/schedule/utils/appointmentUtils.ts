
export const getActivityType = (rental: any) => {
  const today = new Date().toISOString().split('T')[0];
  const rentalStart = new Date(rental.rental_start_date).toISOString().split('T')[0];
  const pickupDate = rental.pickup_time ? new Date(rental.pickup_time).toISOString().split('T')[0] : null;
  const dropoffDate = rental.drop_off_time ? new Date(rental.drop_off_time).toISOString().split('T')[0] : null;
  
  if (pickupDate === today) return 'Owner Drop-off';
  if (dropoffDate === today) return 'Owner Pickup';
  if (rentalStart === today) return 'Rental Event';
  return 'Rental';
};

export const getActivityColor = (activity: string) => {
  const activityLower = activity.toLowerCase();
  if (activityLower.includes('pickup') || activityLower.includes('picking up')) {
    return 'bg-blue-100 border-blue-200 text-blue-800';
  }
  if (activityLower.includes('dropoff') || activityLower.includes('dropping off')) {
    return 'bg-green-100 border-green-200 text-green-800';
  }
  if (activityLower.includes('wearing') || activityLower.includes('being worn')) {
    return 'bg-red-100 border-red-200 text-red-800';
  }
  if (activityLower.includes('try on') || activityLower.includes('try-on')) {
    return 'bg-orange-100 border-orange-200 text-orange-800';
  }
  return 'bg-gray-100 border-gray-200 text-gray-800';
};

export const needsReminder = (activity: string) => {
  return activity.toLowerCase().includes('pickup') || 
         activity.toLowerCase().includes('dropoff') ||
         activity.toLowerCase().includes('try on') ||
         activity.toLowerCase().includes('try-on');
};
