
export interface UploadedImage {
  file: File;
  preview: string;
  id: string;
}

export interface ImageAssignment {
  imageId: string;
  dressId?: string;
  confidence?: 'high' | 'medium' | 'low';
  assignedAt?: Date;
}

export interface UseBulkImageUploadProps {
  onSuccess: () => void;
}
