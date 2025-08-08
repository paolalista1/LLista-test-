
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { X, Image as ImageIcon, MoveUp } from 'lucide-react';

interface ImagePreviewProps {
  image: string;
  index: number;
  isMainImage: boolean;
  onRemove: (index: number) => void;
  onSetAsMain: (index: number) => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({
  image,
  index,
  isMainImage,
  onRemove,
  onSetAsMain
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageLoad = () => {
    setImageLoading(false);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
    console.error('Image failed to load:', image.substring(0, 100) + '...');
  };

  const isBase64 = image.startsWith('data:image/');
  const isUrl = image.startsWith('http');

  return (
    <div className="relative group">
      <div className={`relative border-2 rounded-lg overflow-hidden ${
        isMainImage ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
      }`}>
        {!imageError ? (
          <>
            {imageLoading && (
              <div className="w-full h-32 flex items-center justify-center bg-gray-100">
                <div className="text-center text-gray-400">
                  <ImageIcon className="mx-auto h-6 w-6 mb-1 animate-pulse" />
                  <p className="text-xs">Loading...</p>
                </div>
              </div>
            )}
            <img
              src={image}
              alt={`Dress preview ${index + 1}`}
              className={`w-full h-32 object-cover ${imageLoading ? 'hidden' : 'block'}`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          </>
        ) : (
          <div className="w-full h-32 flex items-center justify-center bg-red-50 border-red-200">
            <div className="text-center text-red-400">
              <ImageIcon className="mx-auto h-6 w-6 mb-1" />
              <p className="text-xs">Failed to load</p>
              <p className="text-xs">{isBase64 ? 'Base64 Image' : isUrl ? 'URL Image' : 'Unknown Format'}</p>
            </div>
          </div>
        )}
        
        {isMainImage && (
          <div className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-2 py-1 rounded shadow-sm">
            Main
          </div>
        )}
      </div>
      
      <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!isMainImage && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onSetAsMain(index)}
            className="h-7 w-7 p-0 bg-white/90 hover:bg-white text-blue-600 hover:text-blue-700 shadow-sm"
            title="Set as main image"
          >
            <MoveUp className="h-3 w-3" />
          </Button>
        )}
        
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onRemove(index)}
          className="h-7 w-7 p-0 bg-white/90 hover:bg-white text-red-500 hover:text-red-700 shadow-sm"
          title="Remove image"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

export default ImagePreview;
