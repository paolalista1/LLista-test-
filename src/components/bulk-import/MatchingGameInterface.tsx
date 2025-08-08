
import React from 'react';
import { type Dress } from '@/lib/supabase';
import type { ImageAssignment, UploadedImage } from '@/types/bulkImageUpload';
import { useMatchingGameLogic } from './matching-game/useMatchingGameLogic';
import MatchingGameHeader from './matching-game/MatchingGameHeader';
import ImagesSection from './matching-game/ImagesSection';
import DressesSection from './matching-game/DressesSection';

interface MatchingGameInterfaceProps {
  uploadedImages: UploadedImage[];
  assignments: ImageAssignment[];
  availableDresses: Dress[];
  onAssignmentChange: (imageId: string, dressId?: string) => void;
  onRemoveImage: (imageId: string) => void;
  onSuccess: () => void;
}

const MatchingGameInterface: React.FC<MatchingGameInterfaceProps> = ({
  uploadedImages,
  assignments,
  availableDresses,
  onAssignmentChange,
  onRemoveImage,
  onSuccess
}) => {
  const {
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
  } = useMatchingGameLogic({
    uploadedImages,
    assignments,
    availableDresses,
    onAssignmentChange,
    onSuccess
  });

  const validAssignments = assignments.filter(a => a.dressId);
  const totalImages = uploadedImages.length;
  const assignedImages = validAssignments.length;
  const assignmentsByDress = validAssignments.reduce((acc, assignment) => {
    const dressId = assignment.dressId!;
    acc[dressId] = (acc[dressId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-4">
      <MatchingGameHeader
        assignedImages={assignedImages}
        totalImages={totalImages}
        isProcessing={isProcessing}
        assignmentMode={assignmentMode}
        selectedImageId={selectedImageId}
        uniqueDressesCount={Object.keys(assignmentsByDress).length}
        onProcessAssignments={handleProcessAssignments}
        onSetAssignmentMode={handleSetAssignmentMode}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ImagesSection
          uploadedImages={uploadedImages}
          draggedImageId={draggedImageId}
          selectedImageId={selectedImageId}
          assignmentMode={assignmentMode}
          onRemoveImage={onRemoveImage}
          onImageDragStart={handleImageDragStart}
          onImageDragEnd={handleImageDragEnd}
          onImageClick={handleImageClick}
        />

        <DressesSection
          availableDresses={availableDresses}
          dropTargetDressId={dropTargetDressId}
          assignmentMode={assignmentMode}
          assignmentsByDress={assignmentsByDress}
          onDressDragOver={handleDressDragOver}
          onDressDragLeave={handleDressDragLeave}
          onDrop={handleDrop}
          onDressClick={handleDressClick}
          onSetDropTargetDressId={setDropTargetDressId}
        />
      </div>
    </div>
  );
};

export default MatchingGameInterface;
