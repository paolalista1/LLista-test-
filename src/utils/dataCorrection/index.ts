
import { toast } from 'sonner';
import { fetchAllDresses, updateDress } from './databaseOperations';
import { correctPriceData } from './priceCorrection';
import { correctOwnerData } from './ownerCorrection';
import { correctNotesData } from './notesCorrection';

export const fixOwnerAndPriceData = async () => {
  try {
    const dresses = await fetchAllDresses();
    if (!dresses) return true;

    let correctedCount = 0;

    for (const dress of dresses) {
      let allUpdates: any = {};
      let needsUpdate = false;

      // Check for price corrections
      const priceCorrection = await correctPriceData(dress);
      if (priceCorrection.needsUpdate) {
        allUpdates = { ...allUpdates, ...priceCorrection.updates };
        needsUpdate = true;
      }

      // Check for owner corrections
      const ownerCorrection = await correctOwnerData(dress);
      if (ownerCorrection.needsUpdate) {
        allUpdates = { ...allUpdates, ...ownerCorrection.updates };
        needsUpdate = true;
      }

      // Check for notes corrections
      const notesCorrection = await correctNotesData(dress);
      if (notesCorrection.needsUpdate) {
        allUpdates = { ...allUpdates, ...notesCorrection.updates };
        needsUpdate = true;
      }

      if (needsUpdate) {
        const success = await updateDress(dress, allUpdates);
        if (success) {
          correctedCount++;
        }
      }
    }

    toast.success(`Successfully corrected data for ${correctedCount} dresses`);
    return true;
  } catch (error) {
    console.error('Error correcting data:', error);
    toast.error('Failed to correct data');
    return false;
  }
};
