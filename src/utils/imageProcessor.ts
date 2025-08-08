
import { toast } from 'sonner';
import { compressImage } from '@/utils/imageCompression';

export const processFileUpload = async (files: FileList): Promise<string[]> => {
  const newImages: string[] = [];

  for (const file of Array.from(files)) {
    if (file.size > 10 * 1024 * 1024) {
      toast.error(`File ${file.name} is too large. Maximum size is 10MB.`);
      continue;
    }

    if (!file.type.startsWith('image/')) {
      toast.error(`File ${file.name} is not an image.`);
      continue;
    }

    try {
      // Use image compression for better performance
      const compressedDataUrl = await compressImage(file, {
        maxWidth: 1200,
        maxHeight: 1200,
        quality: 0.8,
        maxFileSize: 1024 * 1024 // 1MB
      });

      newImages.push(compressedDataUrl);
    } catch (error) {
      console.error('Error processing file:', file.name, error);
      toast.error(`Failed to process ${file.name}`);
    }
  }

  return newImages;
};

export const validateImageUrl = (url: string): boolean => {
  return url.trim().length > 0 && (url.startsWith('http') || url.startsWith('data:image/'));
};
