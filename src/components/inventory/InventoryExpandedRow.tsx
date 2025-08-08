
import React, { useState, useMemo } from 'react';
import { TableCell, TableRow } from '@/components/ui/table';
import { type Dress } from '@/lib/supabase';
import ImageThumbnail from './ImageThumbnail';
import ImageModal from './ImageModal';

interface InventoryExpandedRowProps {
  dress: Dress;
}

// Memoized component to prevent unnecessary re-renders
const InventoryExpandedRow: React.FC<InventoryExpandedRowProps> = React.memo(({ dress }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Enhanced image URL extraction with better error handling
  const imageUrls = useMemo(() => {
    if (!dress.dress_image_url) return [];
    
    try {
      const trimmedUrl = dress.dress_image_url.trim();
      
      // Handle new separator format first
      if (trimmedUrl.includes('|||SEPARATOR|||')) {
        return trimmedUrl
          .split('|||SEPARATOR|||')
          .map(url => url.trim())
          .filter(url => 
            url.length > 0 && 
            url !== 'placeholder.jpg' && 
            url !== 'null' && 
            url !== 'undefined' &&
            (url.startsWith('http') || url.startsWith('data:image/'))
          );
      }
      
      // Enhanced comma-separated format parsing
      const parts = trimmedUrl.split(',').map(part => part.trim());
      const validParts = parts.filter(part => 
        part.length > 0 && 
        part !== 'placeholder.jpg' && 
        part !== 'null' && 
        part !== 'undefined'
      );
      
      if (validParts.length === 0) return [];
      
      // Reconstruct URLs that may have been split by commas
      const reconstructedUrls = [];
      let currentUrl = '';
      
      for (const part of validParts) {
        if (part.startsWith('data:image/')) {
          // Start of new data URL
          if (currentUrl) {
            reconstructedUrls.push(currentUrl);
          }
          currentUrl = part;
        } else if (part.startsWith('http')) {
          // HTTP URL
          if (currentUrl) {
            reconstructedUrls.push(currentUrl);
          }
          reconstructedUrls.push(part);
          currentUrl = '';
        } else if (currentUrl.startsWith('data:image/')) {
          // Continuation of data URL
          currentUrl += ',' + part;
        } else if (!currentUrl && part.length > 0) {
          // Standalone part
          reconstructedUrls.push(part);
        }
      }
      
      if (currentUrl) {
        reconstructedUrls.push(currentUrl);
      }
      
      // Filter to only valid image URLs
      return reconstructedUrls.filter(url => 
        url.startsWith('http') || url.startsWith('data:image/')
      );
      
    } catch (error) {
      console.error(`Error processing image URLs for dress ${dress.dress_number}:`, error);
      return [];
    }
  }, [dress.dress_image_url, dress.dress_number]);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleImageNavigate = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <>
      <TableRow className="bg-gray-50">
        <TableCell colSpan={12} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {(dress.dress_brand || dress.second_size_owner || dress.dress_notes || dress.dress_owner_phone) && (
              <div>
                <h4 className="font-semibold mb-2">Additional Details</h4>
                <div className="space-y-1">
                  {dress.dress_brand && (
                    <div><span className="font-medium">Brand:</span> {dress.dress_brand}</div>
                  )}
                  {dress.dress_owner_phone && (
                    <div><span className="font-medium">Owner Phone:</span> {dress.dress_owner_phone}</div>
                  )}
                  {dress.second_size_owner && (
                    <div><span className="font-medium">Second Size Owner:</span> {dress.second_size_owner}</div>
                  )}
                  {dress.dress_notes && (
                    <div><span className="font-medium">Notes:</span> {dress.dress_notes}</div>
                  )}
                </div>
              </div>
            )}
            
            {dress.rent_price && (
              <div>
                <h4 className="font-semibold mb-2">Profit Breakdown</h4>
                <div className="space-y-1">
                  <div><span className="font-medium">Owner Profit (70%):</span> ${((dress.rent_price || 0) * dress.profit_percentage_owner / 100).toFixed(2)}</div>
                  <div><span className="font-medium">Company Profit (30%):</span> ${((dress.rent_price || 0) * dress.profit_percentage_company / 100).toFixed(2)}</div>
                </div>
              </div>
            )}
            
            <div>
              <h4 className="font-semibold mb-2">Image{imageUrls.length !== 1 ? 's' : ''} ({imageUrls.length})</h4>
              <div className="space-y-2">
                {imageUrls.length === 0 ? (
                  <div className="text-gray-500 text-sm">No images available</div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {imageUrls.slice(0, 6).map((url, index) => (
                      <ImageThumbnail
                        key={`${dress.id}-${index}`}
                        src={url}
                        alt={`Dress ${dress.dress_number} - Image ${index + 1}`}
                        onClick={() => handleImageClick(index)}
                        className="w-16 h-16"
                      />
                    ))}
                  </div>
                )}
                {imageUrls.length > 6 && (
                  <div className="text-gray-500 text-xs">
                    ... and {imageUrls.length - 6} more images (click to view all)
                  </div>
                )}
              </div>
            </div>
          </div>
        </TableCell>
      </TableRow>

      <ImageModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        images={imageUrls}
        currentIndex={currentImageIndex}
        onNavigate={handleImageNavigate}
        dressNumber={dress.dress_number}
      />
    </>
  );
});

InventoryExpandedRow.displayName = 'InventoryExpandedRow';

export default InventoryExpandedRow;
