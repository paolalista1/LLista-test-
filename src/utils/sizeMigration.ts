
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export const migrateSizesFromNotes = async () => {
  try {
    // First, get all dresses between 122-380 that have notes but no dress_size
    const { data: dresses, error: fetchError } = await supabase
      .from('dresses')
      .select('id, dress_number, dress_notes, dress_size')
      .gte('dress_number', '122')
      .lte('dress_number', '380')
      .not('dress_notes', 'is', null)
      .or('dress_size.is.null,dress_size.eq.""');

    if (fetchError) throw fetchError;

    if (!dresses || dresses.length === 0) {
      toast.info('No dresses found that need size migration');
      return true;
    }

    console.log(`Found ${dresses.length} dresses to process for size migration`);

    let updatedCount = 0;

    for (const dress of dresses) {
      if (!dress.dress_notes) continue;

      // Extract size patterns from notes (common size formats)
      const sizePatterns = [
        /\b(XXS|XS|S|M|L|XL|XXL)\b/i,
        /\b(00|0|2|4|6|8|10|12|14|16|18|20)\b/,
        /size\s*:?\s*([A-Z0-9]+)/i,
        /\b([A-Z0-9]{1,3})\s*(?:size|sz)\b/i
      ];

      let extractedSize = '';
      let updatedNotes = dress.dress_notes;

      for (const pattern of sizePatterns) {
        const match = dress.dress_notes.match(pattern);
        if (match) {
          extractedSize = match[1] || match[0];
          // Remove the size from notes
          updatedNotes = dress.dress_notes.replace(match[0], '').trim();
          // Clean up extra spaces and punctuation
          updatedNotes = updatedNotes.replace(/\s+/g, ' ').replace(/^[,\s]+|[,\s]+$/g, '');
          break;
        }
      }

      if (extractedSize) {
        const { error: updateError } = await supabase
          .from('dresses')
          .update({ 
            dress_size: extractedSize,
            dress_notes: updatedNotes || null
          })
          .eq('id', dress.id);

        if (updateError) {
          console.error(`Error updating dress ${dress.dress_number}:`, updateError);
        } else {
          updatedCount++;
          console.log(`Updated dress ${dress.dress_number}: moved size "${extractedSize}" from notes to size column`);
        }
      }
    }

    toast.success(`Successfully migrated sizes for ${updatedCount} dresses from notes to size column`);
    return true;
  } catch (error) {
    console.error('Error migrating sizes:', error);
    toast.error('Failed to migrate sizes from notes');
    return false;
  }
};
