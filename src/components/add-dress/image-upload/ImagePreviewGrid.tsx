
import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';
import ImagePreview from './ImagePreview';

interface ImagePreviewGridProps {
  images: string[];
  onRemoveImage: (index: number) => void;
  onSetAsMainImage: (index: number) => void;
  onClearAll: () => void;
}

const ImagePreviewGrid: React.FC<ImagePreviewGridProps> = ({
  images,
  onRemoveImage,
  onSetAsMainImage,
  onClearAll
}) => {
  if (images.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm">Preview ({images.length} image{images.length > 1 ? 's' : ''})</Label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((image, index) => (
          <ImagePreview
            key={`${image.substring(0, 50)}-${index}`}
            image={image}
            index={index}
            isMainImage={index === 0}
            onRemove={onRemoveImage}
            onSetAsMain={onSetAsMainImage}
          />
        ))}
      </div>
    </div>
  );
};

export default ImagePreviewGrid;
