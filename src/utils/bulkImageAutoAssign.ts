
import { toast } from 'sonner';
import type { Dress } from '@/lib/supabase';
import type { ImageAssignment } from '@/types/bulkImageUpload';

export const createAutoAssignments = (
  assignments: ImageAssignment[],
  availableDresses: Dress[],
  isSequentialMode: boolean
): ImageAssignment[] => {
  if (!isSequentialMode) {
    toast.error('Enable Sequential Assignment Mode first');
    return assignments;
  }

  const updatedAssignments = assignments.map((assignment, index) => {
    if (assignment.dressId) return assignment; // Keep existing assignments
    
    const targetDress = availableDresses[index];
    if (targetDress) {
      return {
        ...assignment,
        dressId: targetDress.id,
        confidence: 'medium' as const
      };
    }
    
    return assignment;
  });

  toast.success('Images auto-assigned starting from dress #1!');
  return updatedAssignments;
};
