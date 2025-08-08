
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload } from 'lucide-react';

interface FileUploadSectionProps {
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isUploading: boolean;
}

const FileUploadSection: React.FC<FileUploadSectionProps> = ({
  onFileUpload,
  isUploading
}) => {
  const handleUploadClick = () => {
    document.getElementById('image-upload')?.click();
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="image-upload" className="text-sm">Upload Screenshots/Images</Label>
      <div className="flex items-center gap-2">
        <Input
          id="image-upload"
          type="file"
          accept="image/*"
          multiple
          onChange={onFileUpload}
          disabled={isUploading}
          className="hidden"
        />
        <Button
          type="button"
          variant="outline"
          onClick={handleUploadClick}
          disabled={isUploading}
          className="flex-1"
        >
          <Upload className="mr-2 h-4 w-4" />
          {isUploading ? 'Uploading...' : 'Choose Image Files'}
        </Button>
      </div>
      <p className="text-xs text-gray-500">
        Supports JPG, PNG, GIF, WebP (max 5MB each). You can select multiple files.
      </p>
    </div>
  );
};

export default FileUploadSection;
