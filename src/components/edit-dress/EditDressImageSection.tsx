
import React from 'react';
import { Label } from '@/components/ui/label';
import LazyImageUploadSection from '../add-dress/image-upload/LazyImageUploadSection';

interface EditDressImageSectionProps {
  currentImageUrl: string;
  onImageUrlChange: (url: string) => void;
}

const EditDressImageSection: React.FC<EditDressImageSectionProps> = ({
  currentImageUrl,
  onImageUrlChange
}) => {
  return (
    <div className="space-y-4">
      <Label className="text-base font-medium">Dress Images</Label>
      <LazyImageUploadSection
        currentImageUrl={currentImageUrl}
        onImageUrlChange={onImageUrlChange}
      />
    </div>
  );
};

export default EditDressImageSection;
