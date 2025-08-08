
import { supabase } from '@/lib/supabase';

export const correctPriceData = async (dress: any) => {
  const updates: any = {};
  let needsUpdate = false;

  // Check if owner column contains a price (number)
  if (dress.dress_owner && /^\d+(\.\d+)?$/.test(dress.dress_owner.toString())) {
    const priceValue = parseFloat(dress.dress_owner.toString());
    if (!isNaN(priceValue) && priceValue > 0) {
      updates.rent_price = priceValue;
      updates.dress_owner = null; // Clear the incorrect owner data
      needsUpdate = true;
      console.log(`Dress ${dress.dress_number}: Moving price ${priceValue} from owner to price column`);
    }
  }

  // Check if size column contains a price
  if (dress.dress_size && /^\d+(\.\d+)?$/.test(dress.dress_size) && !dress.rent_price) {
    const priceValue = parseFloat(dress.dress_size);
    if (!isNaN(priceValue) && priceValue > 0) {
      updates.rent_price = priceValue;
      updates.dress_size = null;
      needsUpdate = true;
      console.log(`Dress ${dress.dress_number}: Moving price ${priceValue} from size to price column`);
    }
  }

  return { updates, needsUpdate };
};
