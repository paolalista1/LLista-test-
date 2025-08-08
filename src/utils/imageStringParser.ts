
// Optimized image parsing with chunked processing to prevent UI blocking
export const parseImageStringAsync = async (imageString: string): Promise<string[]> => {
  if (!imageString) return [];
  
  return new Promise((resolve) => {
    // Use setTimeout to break up the processing and prevent UI blocking
    setTimeout(() => {
      try {
        // Handle new separator format first (most efficient)
        if (imageString.includes('|||SEPARATOR|||')) {
          const result = imageString
            .split('|||SEPARATOR|||')
            .map(url => url.trim())
            .filter(Boolean);
          resolve(result);
          return;
        }
        
        // Optimized old format parsing with chunked processing
        const parts = [];
        let currentPart = '';
        let inBase64 = false;
        
        // Process in smaller chunks to avoid blocking
        const chunkSize = 1000;
        let index = 0;
        
        const processChunk = () => {
          const endIndex = Math.min(index + chunkSize, imageString.length);
          
          for (let i = index; i < endIndex; i++) {
            const char = imageString[i];
            
            if (char === ',' && !inBase64) {
              if (currentPart.trim()) {
                parts.push(currentPart.trim());
              }
              currentPart = '';
            } else {
              currentPart += char;
              
              if (currentPart.includes('data:image/') && currentPart.includes(';base64,')) {
                inBase64 = true;
              }
              
              if (inBase64 && (char === ' ' || (currentPart.includes('http') && !currentPart.startsWith('data:')))) {
                inBase64 = false;
              }
            }
          }
          
          index = endIndex;
          
          if (index < imageString.length) {
            // Continue processing in next frame
            requestAnimationFrame(processChunk);
          } else {
            // Finished processing
            if (currentPart.trim()) {
              parts.push(currentPart.trim());
            }
            
            const validImages = parts.filter(img => 
              img && (img.startsWith('http') || img.startsWith('data:image/'))
            );
            
            resolve(validImages);
          }
        };
        
        processChunk();
      } catch (error) {
        console.error('Error parsing image string:', error);
        resolve([]);
      }
    }, 0);
  });
};
