import { supabase, type Dress } from '@/lib/supabase';
import { toast } from 'sonner';
import { compressImageForUpload } from './bulkImageProcessor';
import type { ImageAssignment, UploadedImage } from '@/types/bulkImageUpload';

export const groupAssignmentsByDress = (assignments: ImageAssignment[]) => {
  return assignments.reduce((acc, assignment) => {
    const dressId = assignment.dressId!;
    if (!acc[dressId]) {
      acc[dressId] = [];
    }
    acc[dressId].push(assignment);
    return acc;
  }, {} as Record<string, ImageAssignment[]>);
};

export const processImageAssignments = async (
  assignments: ImageAssignment[],
  uploadedImages: UploadedImage[],
  availableDresses: Dress[]
) => {
  const validAssignments = assignments.filter(a => a.dressId);
  
  if (validAssignments.length === 0) {
    toast.error('No valid assignments to process');
    return false;
  }

  const assignmentsByDress = groupAssignmentsByDress(validAssignments);
  const updates: { id: string; imageUrl: string }[] = [];

  for (const [dressId, dressAssignments] of Object.entries(assignmentsByDress)) {
    // Sort assignments by assignedAt timestamp to preserve order
    const sortedAssignments = dressAssignments.sort((a, b) => {
      if (!a.assignedAt || !b.assignedAt) return 0;
      return a.assignedAt.getTime() - b.assignedAt.getTime();
    });
    
    const newImages: string[] = [];
    
    // Process images in the order they were assigned
    for (const assignment of sortedAssignments) {
      const image = uploadedImages.find(img => img.id === assignment.imageId);
      if (!image) continue;

      const compressedDataUrl = await compressImageForUpload(image.file);
      newImages.push(compressedDataUrl);
    }

    if (newImages.length === 0) continue;

    // Get existing dress images
    const dress = availableDresses.find(d => d.id === dressId);
    let existingImages: string[] = [];
    
    if (dress?.dress_image_url) {
      existingImages = dress.dress_image_url.split('|||SEPARATOR|||').filter(Boolean);
    }

    let updatedImages: string[];
    
    if (existingImages.length === 0) {
      // No existing images, new images become the complete set
      updatedImages = newImages;
    } else {
      // Existing images present - insert new images after the first (main) image
      const [mainImage, ...otherImages] = existingImages;
      updatedImages = [mainImage, ...newImages, ...otherImages];
    }

    updates.push({
      id: dressId,
      imageUrl: updatedImages.join('|||SEPARATOR|||')
    });
  }

  // Batch update dresses
  for (const update of updates) {
    const { error } = await supabase
      .from('dresses')
      .update({ dress_image_url: update.imageUrl })
      .eq('id', update.id);

    if (error) throw error;
  }

  toast.success(`Successfully processed ${updates.length} dress${updates.length > 1 ? 'es' : ''} with ${validAssignments.length} image${validAssignments.length > 1 ? 's' : ''}!`);
  return true;
};
