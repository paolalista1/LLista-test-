
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Image as ImageIcon } from 'lucide-react';
import { type Dress } from '@/lib/supabase';
import ImageCard from './ImageCard';

interface UploadedImage {
  file: File;
  preview: string;
  id: string;
}

interface ImageAssignment {
  imageId: string;
  dressId?: string;
  confidence?: 'high' | 'medium' | 'low';
}

interface ImagesPanelProps {
  uploadedImages: UploadedImage[];
  assignments: ImageAssignment[];
  availableDresses: Dress[];
  draggedImageId: string | null;
  onDragStart: (e: React.DragEvent, imageId: string) => void;
  onDragEnd: () => void;
  onAssignment: (imageId: string, dressId: string | undefined) => void;
}

const ImagesPanel: React.FC<ImagesPanelProps> = ({
  uploadedImages,
  assignments,
  availableDresses,
  draggedImageId,
  onDragStart,
  onDragEnd,
  onAssignment
}) => {
  const getAssignedDress = (imageId: string) => {
    const assignment = assignments.find(a => a.imageId === imageId);
    return assignment?.dressId ? availableDresses.find(d => d.id === assignment.dressId) : null;
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <ImageIcon className="h-4 w-4" />
          Images ({uploadedImages.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-2">
        <ScrollArea className="h-[500px]">
          <div className="grid grid-cols-2 gap-2">
            {uploadedImages.map((image) => {
              const assignedDress = getAssignedDress(image.id);
              const isDragging = draggedImageId === image.id;
              
              return (
                <ImageCard
                  key={image.id}
                  image={image}
                  onRemove={(imageId) => onAssignment(imageId, undefined)}
                  isDragging={isDragging}
                  onDragStart={onDragStart}
                  onDragEnd={onDragEnd}
                />
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ImagesPanel;
