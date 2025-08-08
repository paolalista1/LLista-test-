
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type Dress } from '@/lib/supabase';

interface DressCardProps {
  dress: Dress;
  isDropTarget?: boolean;
  assignmentMode?: 'drag' | 'click';
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, dressId: string) => void;
  onClick?: (dressId: string) => void;
  assignedImageCount?: number;
}

const DressCard: React.FC<DressCardProps> = ({
  dress,
  isDropTarget = false,
  assignmentMode = 'drag',
  onDragOver,
  onDragLeave,
  onDrop,
  onClick,
  assignedImageCount = 0
}) => {
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (assignmentMode === 'drag') {
      e.preventDefault();
      onDragOver(e);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (assignmentMode === 'drag') {
      e.preventDefault();
      onDragLeave(e);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (assignmentMode === 'drag') {
      e.preventDefault();
      onDrop(e, dress.id);
    }
  };

  const handleClick = () => {
    if (assignmentMode === 'click' && onClick) {
      onClick(dress.id);
    }
  };

  const getBorderColor = () => {
    if (isDropTarget && assignmentMode === 'drag') {
      return 'border-green-500 bg-green-50 shadow-lg scale-105';
    }
    return 'border-gray-200 hover:border-gray-300 hover:shadow-md';
  };

  return (
    <Card 
      className={`
        transition-all duration-200 border-2 ${getBorderColor()}
        ${assignmentMode === 'click' ? 'cursor-pointer' : 'cursor-default'}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">
            #{dress.dress_number}
          </h3>
          {assignedImageCount > 0 && (
            <Badge variant="secondary">
              {assignedImageCount} image{assignedImageCount > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
        
        <div className="space-y-1 text-sm text-gray-600">
          {dress.color && (
            <p><span className="font-medium">Color:</span> {dress.color}</p>
          )}
          {dress.dress_size && (
            <p><span className="font-medium">Size:</span> {dress.dress_size}</p>
          )}
          {dress.dress_owner && (
            <p><span className="font-medium">Owner:</span> {dress.dress_owner}</p>
          )}
          {dress.type && (
            <p><span className="font-medium">Type:</span> {dress.type}</p>
          )}
        </div>
        
        {isDropTarget && assignmentMode === 'drag' && (
          <div className="mt-3 text-center text-green-600 font-medium">
            Drop image here
          </div>
        )}
        
        {assignmentMode === 'click' && (
          <div className="mt-3 text-center text-blue-600 text-sm">
            Click to assign selected image
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DressCard;
