
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { UploadedImage } from '@/types/bulkImageUpload';
import ImageCard from '../ImageCard';

interface ImagesSectionProps {
  uploadedImages: UploadedImage[];
  draggedImageId: string | null;
  selectedImageId: string | null;
  assignmentMode: 'drag' | 'click';
  onRemoveImage: (imageId: string) => void;
  onImageDragStart: (e: React.DragEvent<HTMLDivElement>, imageId: string) => void;
  onImageDragEnd: () => void;
  onImageClick: (imageId: string) => void;
}

const ImagesSection: React.FC<ImagesSectionProps> = ({
  uploadedImages,
  draggedImageId,
  selectedImageId,
  assignmentMode,
  onRemoveImage,
  onImageDragStart,
  onImageDragEnd,
  onImageClick
}) => {
  return (
    <Card className="h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Images ({uploadedImages.length})</CardTitle>
        <p className="text-sm text-gray-600">
          {assignmentMode === 'drag' ? 'Drag images to assign them to dresses' : 'Click an image to select it'}
        </p>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] w-full">
          <div className="grid grid-cols-2 gap-3 pr-3">
            {uploadedImages.map((image) => (
              <ImageCard
                key={image.id}
                image={image}
                onRemove={onRemoveImage}
                isDragging={draggedImageId === image.id}
                isSelected={selectedImageId === image.id}
                assignmentMode={assignmentMode}
                onDragStart={onImageDragStart}
                onDragEnd={onImageDragEnd}
                onClick={onImageClick}
              />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ImagesSection;
