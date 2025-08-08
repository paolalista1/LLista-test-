
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface ImageUrlInputProps {
  urlInput: string;
  setUrlInput: (value: string) => void;
  onAddUrl: () => void;
  isUploading: boolean;
}

const ImageUrlInput: React.FC<ImageUrlInputProps> = ({
  urlInput,
  setUrlInput,
  onAddUrl,
  isUploading
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onAddUrl();
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="image-url" className="text-sm">Add Image URL</Label>
      <div className="flex gap-2">
        <Input
          id="image-url"
          placeholder="https://example.com/image.jpg"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          disabled={isUploading}
          onKeyPress={handleKeyPress}
        />
        <Button
          type="button"
          onClick={onAddUrl}
          disabled={!urlInput.trim() || isUploading}
          variant="outline"
        >
          Add
        </Button>
      </div>
    </div>
  );
};

export default ImageUrlInput;
