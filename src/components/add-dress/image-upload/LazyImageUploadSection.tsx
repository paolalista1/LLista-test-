
import React, { useState, Suspense } from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Images, Loader2 } from 'lucide-react';

// Lazy load the actual ImageUploadSection to prevent immediate processing
const ImageUploadSection = React.lazy(() => import('../ImageUploadSection'));

interface LazyImageUploadSectionProps {
  currentImageUrl: string;
  onImageUrlChange: (url: string) => void;
}

const LazyImageUploadSection: React.FC<LazyImageUploadSectionProps> = ({
  currentImageUrl,
  onImageUrlChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const imageCount = currentImageUrl ? currentImageUrl.split('|||SEPARATOR|||').filter(Boolean).length : 0;

  if (!isExpanded) {
    return (
      <div className="space-y-4">
        <Label className="text-base font-medium">Dress Images</Label>
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
          <Images className="h-8 w-8 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-3">
            {imageCount > 0 ? `${imageCount} image(s) attached` : 'No images attached'}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsExpanded(true)}
            className="w-full"
          >
            {imageCount > 0 ? 'Edit Images' : 'Add Images'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Suspense 
      fallback={
        <div className="space-y-4">
          <Label className="text-base font-medium">Dress Images</Label>
          <div className="border rounded-lg p-6 text-center">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
            <p className="text-sm text-gray-600">Loading image editor...</p>
          </div>
        </div>
      }
    >
      <ImageUploadSection
        currentImageUrl={currentImageUrl}
        onImageUrlChange={onImageUrlChange}
      />
    </Suspense>
  );
};

export default LazyImageUploadSection;
