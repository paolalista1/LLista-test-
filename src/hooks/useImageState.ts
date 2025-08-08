
import { useState, useCallback } from 'react';
import { toast } from 'sonner';

export const useImageState = (onImageUrlChange: (url: string) => void) => {
  const [images, setImages] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState('');

  const updateImageUrl = useCallback((newImages: string[]) => {
    const imageString = newImages.length > 0 ? newImages.join('|||SEPARATOR|||') : '';
    onImageUrlChange(imageString);
  }, [onImageUrlChange]);

  const addImages = useCallback((newImages: string[]) => {
    if (newImages.length > 0) {
      const updatedImages = [...images, ...newImages];
      setImages(updatedImages);
      updateImageUrl(updatedImages);
      toast.success(`${newImages.length} image(s) uploaded and compressed successfully!`);
    }
  }, [images, updateImageUrl]);

  const addUrlImage = useCallback(() => {
    if (!urlInput.trim()) return;

    const newImages = [...images, urlInput.trim()];
    setImages(newImages);
    updateImageUrl(newImages);
    setUrlInput('');
    toast.success('Image URL added successfully!');
  }, [images, urlInput, updateImageUrl]);

  const removeImage = useCallback((index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    updateImageUrl(newImages);
    toast.success('Image removed');
  }, [images, updateImageUrl]);

  const setAsMainImage = useCallback((index: number) => {
    if (index === 0) return;
    
    const newImages = [...images];
    const [mainImage] = newImages.splice(index, 1);
    newImages.unshift(mainImage);
    
    setImages(newImages);
    updateImageUrl(newImages);
    toast.success('Main image updated');
  }, [images, updateImageUrl]);

  const clearAllImages = useCallback(() => {
    setImages([]);
    updateImageUrl([]);
    toast.success('All images removed');
  }, [updateImageUrl]);

  return {
    images,
    setImages,
    urlInput,
    setUrlInput,
    addImages,
    addUrlImage,
    removeImage,
    setAsMainImage,
    clearAllImages
  };
};
