
import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { type Dress } from '@/lib/supabase';
import type { ImageAssignment, UploadedImage } from '@/types/bulkImageUpload';
import { processImageAssignments } from '@/utils/bulkImageAssignments';

interface UseMatchingGameLogicProps {
  uploadedImages: UploadedImage[];
  assignments: ImageAssignment[];
  availableDresses: Dress[];
  onAssignmentChange: (imageId: string, dressId?: string) => void;
  onSuccess: () => void;
}

export const useMatchingGameLogic = ({
  uploadedImages,
  assignments,
  availableDresses,
  onAssignmentChange,
  onSuccess
}: UseMatchingGameLogicProps) => {
  const [draggedImageId, setDraggedImageId] = useState<string | null>(null);
  const [dropTargetDressId, setDropTargetDressId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [assignmentMode, setAssignmentMode] = useState<'drag' | 'click'>('drag');

  const handleImageDragStart = useCallback((e: React.DragEvent<HTMLDivElement>, imageId: string) => {
    console.log('Drag started for image:', imageId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', imageId);
    setDraggedImageId(imageId);
  }, []);

  const handleImageDragEnd = useCallback(() => {
    console.log('Drag ended');
    setDraggedImageId(null);
    setDropTargetDressId(null);
  }, []);

  const handleDressDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDressDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;
    
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      setDropTargetDressId(null);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>, dressId: string) => {
    e.preventDefault();
    
    const imageId = e.dataTransfer.getData('text/plain');
    console.log('Drop event - imageId:', imageId, 'dressId:', dressId);
    
    if (imageId && draggedImageId) {
      onAssignmentChange(imageId, dressId);
      toast.success('Image assigned successfully!');
    }
    
    setDraggedImageId(null);
    setDropTargetDressId(null);
  }, [draggedImageId, onAssignmentChange]);

  const handleImageClick = useCallback((imageId: string) => {
    if (assignmentMode === 'click') {
      setSelectedImageId(prevSelected => prevSelected === imageId ? null : imageId);
      console.log('Image selected:', imageId);
    }
  }, [assignmentMode]);

  const handleDressClick = useCallback((dressId: string) => {
    if (assignmentMode === 'click' && selectedImageId) {
      console.log('Click assignment - imageId:', selectedImageId, 'dressId:', dressId);
      onAssignmentChange(selectedImageId, dressId);
      setSelectedImageId(null);
      toast.success('Image assigned successfully!');
    }
  }, [assignmentMode, selectedImageId, onAssignmentChange]);

  const handleProcessAssignments = async () => {
    setIsProcessing(true);
    try {
      const success = await processImageAssignments(assignments, uploadedImages, availableDresses);
      if (success) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error processing assignments:', error);
      toast.error('Failed to process assignments');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSetAssignmentMode = useCallback((mode: 'drag' | 'click') => {
    setAssignmentMode(mode);
    if (mode === 'drag') {
      setSelectedImageId(null);
    }
  }, []);

  return {
    draggedImageId,
    dropTargetDressId,
    isProcessing,
    selectedImageId,
    assignmentMode,
    setDropTargetDressId,
    handleImageDragStart,
    handleImageDragEnd,
    handleDressDragOver,
    handleDressDragLeave,
    handleDrop,
    handleImageClick,
    handleDressClick,
    handleProcessAssignments,
    handleSetAssignmentMode
  };
};
