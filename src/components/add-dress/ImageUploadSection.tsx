
import React from 'react';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import ImageUrlInput from './image-upload/ImageUrlInput';
import FileUploadSection from './image-upload/FileUploadSection';
import ImagePreviewGrid from './image-upload/ImagePreviewGrid';
import { useImageUpload } from './image-upload/useImageUpload';

interface ImageUploadSectionProps {
  currentImageUrl: string;
  onImageUrlChange: (url: string) => void;
}

const ImageUploadSection: React.FC<ImageUploadSectionProps> = ({
  currentImageUrl,
  onImageUrlChange
}) => {
  const {
    isUploading,
    images,
    urlInput,
    isProcessingImages,
    setUrlInput,
    handleFileUpload,
    handleUrlAdd,
    removeImage,
    setAsMainImage,
    clearAllImages
  } = useImageUpload({ currentImageUrl, onImageUrlChange });

  return (
    <div className="space-y-4">
      <Label className="text-base font-medium">Dress Images</Label>
      
      {isProcessingImages && (
        <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 border border-blue-200 rounded-lg p-3">
          <Loader2 className="h-4 w-4 animate-spin" />
          Processing images...
        </div>
      )}
      
      <ImageUrlInput
        urlInput={urlInput}
        setUrlInput={setUrlInput}
        onAddUrl={handleUrlAdd}
        isUploading={isUploading}
      />

      {/* OR divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 border-t border-gray-200"></div>
        <span className="text-sm text-gray-500">OR</span>
        <div className="flex-1 border-t border-gray-200"></div>
      </div>

      <FileUploadSection
        onFileUpload={handleFileUpload}
        isUploading={isUploading}
      />

      <ImagePreviewGrid
        images={images}
        onRemoveImage={removeImage}
        onSetAsMainImage={setAsMainImage}
        onClearAll={clearAllImages}
      />
    </div>
  );
};

export default ImageUploadSection;
