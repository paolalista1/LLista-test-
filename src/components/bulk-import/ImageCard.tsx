
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { X, Move } from 'lucide-react';
import type { UploadedImage } from '@/types/bulkImageUpload';

interface ImageCardProps {
  image: UploadedImage;
  onRemove: (imageId: string) => void;
  isDragging?: boolean;
  isSelected?: boolean;
  assignmentMode?: 'drag' | 'click';
  onDragStart: (e: React.DragEvent<HTMLDivElement>, imageId: string) => void;
  onDragEnd: () => void;
  onClick?: (imageId: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({
  image,
  onRemove,
  isDragging = false,
  isSelected = false,
  assignmentMode = 'drag',
  onDragStart,
  onDragEnd,
  onClick
}) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    onDragStart(e, image.id);
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    onDragEnd();
  };

  const handleClick = () => {
    if (assignmentMode === 'click' && onClick) {
      onClick(image.id);
    }
  };

  const getBorderColor = () => {
    if (isDragging) return 'border-blue-500 bg-blue-50 opacity-50 scale-95';
    if (isSelected) return 'border-green-500 bg-green-50';
    return 'border-gray-200 hover:border-gray-300';
  };

  return (
    <Card 
      className={`
        relative transition-all duration-200 hover:shadow-lg border-2 ${getBorderColor()}
        ${assignmentMode === 'drag' ? 'cursor-move' : 'cursor-pointer'}
      `}
      draggable={assignmentMode === 'drag'}
      onDragStart={assignmentMode === 'drag' ? handleDragStart : undefined}
      onDragEnd={assignmentMode === 'drag' ? handleDragEnd : undefined}
      onClick={handleClick}
    >
      <CardContent className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1">
            {assignmentMode === 'drag' && <Move className="h-4 w-4 text-gray-400" />}
            {isSelected && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(image.id);
            }}
            className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
          <img
            src={image.preview}
            alt="Uploaded"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
        
        <p className="text-xs text-gray-600 truncate">
          {image.file.name}
        </p>
        
        {isSelected && (
          <div className="text-xs text-green-600 font-medium mt-1">
            Selected - click a dress to assign
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ImageCard;
