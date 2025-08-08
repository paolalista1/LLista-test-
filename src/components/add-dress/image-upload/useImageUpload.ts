
import { useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'sonner';
import { parseImageStringAsync } from '@/utils/imageStringParser';
import { processFileUpload, validateImageUrl } from '@/utils/imageProcessor';
import { useImageState } from '@/hooks/useImageState';

interface UseImageUploadProps {
  currentImageUrl: string;
  onImageUrlChange: (url: string) => void;
}

export const useImageUpload = ({ currentImageUrl, onImageUrlChange }: UseImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessingImages, setIsProcessingImages] = useState(false);
  const parseTimeoutRef = useRef<NodeJS.Timeout>();

  const {
    images,
    setImages,
    urlInput,
    setUrlInput,
    addImages,
    addUrlImage,
    removeImage,
    setAsMainImage,
    clearAllImages
  } = useImageState(onImageUrlChange);

  // Debounced image parsing to prevent excessive processing
  const debouncedParseImages = useCallback(async (imageUrl: string) => {
    // Clear any existing timeout
    if (parseTimeoutRef.current) {
      clearTimeout(parseTimeoutRef.current);
    }

    // Set a small timeout to debounce rapid changes
    parseTimeoutRef.current = setTimeout(async () => {
      if (!imageUrl) {
        setImages([]);
        setIsProcessingImages(false);
        return;
      }

      setIsProcessingImages(true);
      
      try {
        const parsed = await parseImageStringAsync(imageUrl);
        setImages(parsed);
      } catch (error) {
        console.error('Error parsing images:', error);
        setImages([]);
      } finally {
        setIsProcessingImages(false);
      }
    }, 100);
  }, [setImages]);

  // Only parse when currentImageUrl changes, with debouncing
  useEffect(() => {
    debouncedParseImages(currentImageUrl);
    
    return () => {
      if (parseTimeoutRef.current) {
        clearTimeout(parseTimeoutRef.current);
      }
    };
  }, [currentImageUrl, debouncedParseImages]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);

    try {
      const newImages = await processFileUpload(files);
      addImages(newImages);
    } catch (error) {
      console.error('Error uploading files:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsUploading(false);
      event.target.value = '';
    }
  };

  const handleUrlAdd = useCallback(() => {
    if (!validateImageUrl(urlInput)) {
      toast.error('Please enter a valid image URL');
      return;
    }
    addUrlImage();
  }, [urlInput, addUrlImage]);

  return {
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
  };
};
