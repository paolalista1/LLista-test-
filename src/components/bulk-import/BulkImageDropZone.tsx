
import React, { useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

interface BulkImageDropZoneProps {
  onImageUpload: (files: File[]) => void;
  isProcessing: boolean;
}

const BulkImageDropZone: React.FC<BulkImageDropZoneProps> = ({
  onImageUpload,
  isProcessing
}) => {
  const [isDragOver, setIsDragOver] = React.useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    );

    if (files.length === 0) {
      toast.error('Please drop image files only');
      return;
    }

    onImageUpload(files);
  }, [onImageUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onImageUpload(files);
    }
    e.target.value = ''; // Reset input
  }, [onImageUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  return (
    <Card 
      className={`border-2 border-dashed transition-colors cursor-pointer ${
        isDragOver 
          ? 'border-blue-500 bg-blue-50' 
          : 'border-gray-300 hover:border-gray-400'
      } ${isProcessing ? 'opacity-50 pointer-events-none' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => document.getElementById('bulk-image-input')?.click()}
    >
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          {isDragOver ? (
            <Upload className="h-8 w-8 text-blue-500" />
          ) : (
            <ImageIcon className="h-8 w-8 text-gray-500" />
          )}
        </div>
        
        <h3 className="text-lg font-semibold mb-2">
          {isDragOver ? 'Drop images here' : 'Upload Multiple Images'}
        </h3>
        
        <p className="text-gray-500 mb-4 max-w-sm">
          Drag and drop your dress images here, or click to browse. 
          Upload them in inventory order for best results.
        </p>
        
        <div className="text-sm text-gray-400">
          Supports: JPG, PNG, GIF, WebP • Max 10MB per image
        </div>
        
        <input
          id="bulk-image-input"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileInput}
          className="hidden"
          disabled={isProcessing}
        />
      </CardContent>
    </Card>
  );
};

export default BulkImageDropZone;
