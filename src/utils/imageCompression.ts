
export interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  maxFileSize?: number; // in bytes
}

export const compressImage = async (
  file: File,
  options: CompressionOptions = {}
): Promise<string> => {
  const {
    maxWidth = 1200,
    maxHeight = 1200,
    quality = 0.8,
    maxFileSize = 1024 * 1024 // 1MB default
  } = options;

  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Calculate new dimensions while maintaining aspect ratio
      let { width, height } = img;
      
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width *= ratio;
        height *= ratio;
      }

      canvas.width = width;
      canvas.height = height;

      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }

      // Draw and compress
      ctx.drawImage(img, 0, 0, width, height);
      
      // Try different quality levels to meet file size requirement
      let currentQuality = quality;
      const compress = () => {
        const dataUrl = canvas.toDataURL('image/jpeg', currentQuality);
        
        // Estimate file size (base64 is ~33% larger than binary)
        const estimatedSize = (dataUrl.length * 0.75);
        
        if (estimatedSize <= maxFileSize || currentQuality <= 0.1) {
          resolve(dataUrl);
        } else {
          currentQuality -= 0.1;
          setTimeout(compress, 0); // Prevent blocking
        }
      };
      
      compress();
    };

    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
};

export const batchCompressImages = async (
  files: File[],
  options: CompressionOptions = {},
  onProgress?: (completed: number, total: number) => void
): Promise<string[]> => {
  const results: string[] = [];
  const batchSize = 3; // Process 3 images at a time to prevent overwhelming the browser
  
  for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize);
    const batchPromises = batch.map(file => compressImage(file, options));
    
    try {
      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
      
      if (onProgress) {
        onProgress(Math.min(i + batchSize, files.length), files.length);
      }
    } catch (error) {
      console.error('Batch compression failed:', error);
      throw error;
    }
    
    // Small delay between batches to prevent UI freezing
    if (i + batchSize < files.length) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  }
  
  return results;
};
