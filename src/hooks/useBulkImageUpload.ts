
import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { processImageFiles } from '@/utils/bulkImageProcessor';
import { processImageAssignments } from '@/utils/bulkImageAssignments';
import type { 
  UploadedImage, 
  ImageAssignment, 
  UseBulkImageUploadProps 
} from '@/types/bulkImageUpload';
import type { Dress } from '@/lib/supabase';

export const useBulkImageUpload = ({ onSuccess }: UseBulkImageUploadProps) => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [assignments, setAssignments] = useState<ImageAssignment[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Fetch only dresses that need images with optimized query
  const { data: allDresses, refetch } = useQuery({
    queryKey: ['dresses-needing-images'],
    queryFn: async (): Promise<Dress[]> => {
      console.log('Fetching dresses that need images...');
      
      const { data, error } = await supabase
        .from('dresses')
        .select('*')
        .or('dress_image_url.is.null,dress_image_url.eq.,dress_image_url.eq.placeholder.jpg,dress_image_url.eq.null,dress_image_url.eq.undefined')
        .order('dress_number_numeric', { ascending: true });

      if (error) {
        console.error('Error fetching dresses needing images:', error);
        throw new Error(error.message);
      }

      console.log(`Fetched ${data?.length || 0} dresses that need images`);
      return data || [];
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 2,
  });

  // Don't filter out any dresses - allow multiple image assignments per dress
  const availableDresses = allDresses || [];

  const handleImageUpload = useCallback(async (files: File[]) => {
    setIsProcessing(true);
    
    try {
      const newImages = await processImageFiles(files);
      setUploadedImages(prev => [...prev, ...newImages]);
      
      // Initialize assignments without assignedAt timestamp
      const newAssignments: ImageAssignment[] = newImages.map(img => ({
        imageId: img.id
      }));
      
      setAssignments(prev => [...prev, ...newAssignments]);
      
      toast.success(`${newImages.length} images uploaded successfully!`);
    } catch (error) {
      console.error('Error uploading images:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleAssignment = useCallback((imageId: string, dressId?: string) => {
    setAssignments(prev => prev.map(assignment => 
      assignment.imageId === imageId 
        ? { 
            ...assignment, 
            dressId,
            assignedAt: dressId ? new Date() : undefined
          }
        : assignment
    ));
    
    if (dressId) {
      toast.success('Image assigned successfully!');
    } else {
      // Remove the image and its assignment when dressId is undefined
      setUploadedImages(prev => prev.filter(img => img.id !== imageId));
      setAssignments(prev => prev.filter(assignment => assignment.imageId !== imageId));
      toast.success('Image removed');
    }
  }, []);

  const handleBatchProcess = useCallback(async () => {
    setIsProcessing(true);

    try {
      const success = await processImageAssignments(
        assignments,
        uploadedImages,
        availableDresses
      );

      if (success) {
        // Clean up
        clearAll();
        refetch();
        onSuccess();
      }
    } catch (error) {
      console.error('Error processing assignments:', error);
      toast.error('Failed to process image assignments');
    } finally {
      setIsProcessing(false);
    }
  }, [assignments, uploadedImages, availableDresses, refetch, onSuccess]);

  const clearAll = useCallback(() => {
    // Clean up preview URLs
    uploadedImages.forEach(img => URL.revokeObjectURL(img.preview));
    
    setUploadedImages([]);
    setAssignments([]);
  }, [uploadedImages]);

  console.log('Available dresses for bulk upload:', availableDresses.length, availableDresses.map(d => ({ id: d.id, number: d.dress_number, imageUrl: d.dress_image_url })));

  return {
    uploadedImages,
    assignments,
    isProcessing,
    availableDresses,
    handleImageUpload,
    handleAssignment,
    handleBatchProcess,
    clearAll
  };
};
