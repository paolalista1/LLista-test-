
import { toast } from 'sonner';
import { compressImage } from '@/utils/imageCompression';
import type { UploadedImage } from '@/types/bulkImageUpload';

export const processImageFiles = async (files: File[]): Promise<UploadedImage[]> => {
  const newImages: UploadedImage[] = [];
  
  for (const file of files) {
    if (file.size > 10 * 1024 * 1024) {
      toast.error(`File ${file.name} is too large. Maximum size is 10MB.`);
      continue;
    }

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const preview = URL.createObjectURL(file);
    
    newImages.push({
      file,
      preview,
      id
    });
  }

  return newImages;
};

export const compressImageForUpload = async (file: File): Promise<string> => {
  return await compressImage(file, {
    maxWidth: 1200,
    maxHeight: 1200,
    quality: 0.8,
    maxFileSize: 1024 * 1024 // 1MB
  });
};
