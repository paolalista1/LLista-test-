
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Check, ArrowRight } from 'lucide-react';
import { type Dress } from '@/lib/supabase';

interface UploadedImage {
  file: File;
  preview: string;
  id: string;
}

interface ImageAssignment {
  imageId: string;
  dressId?: string;
  confidence?: 'high' | 'medium' | 'low';
}

interface ImageAssignmentGridProps {
  uploadedImages: UploadedImage[];
  assignments: ImageAssignment[];
  availableDresses: Dress[];
  onAssignment: (imageId: string, dressId: string | undefined) => void;
  isSequentialMode: boolean;
}

const ImageAssignmentGrid: React.FC<ImageAssignmentGridProps> = ({
  uploadedImages,
  assignments,
  availableDresses,
  onAssignment,
  isSequentialMode
}) => {
  const getAssignment = (imageId: string) => {
    return assignments.find(a => a.imageId === imageId);
  };

  const getAssignedDress = (imageId: string) => {
    const assignment = getAssignment(imageId);
    if (assignment?.dressId) {
      return availableDresses.find(d => d.id === assignment.dressId);
    }
    return null;
  };

  const getExpectedDress = (index: number) => {
    if (!isSequentialMode) return null;
    return availableDresses[index] || null;
  };

  return (
    <div className="space-y-4">
      {uploadedImages.map((image, index) => {
        const assignment = getAssignment(image.id);
        const assignedDress = getAssignedDress(image.id);
        const expectedDress = getExpectedDress(index);
        const isCorrectOrder = expectedDress && assignedDress?.id === expectedDress.id;

        return (
          <Card key={image.id} className="p-4">
            <div className="flex items-center gap-4">
              {/* Image Preview */}
              <div className="flex-shrink-0">
                <img
                  src={image.preview}
                  alt={`Upload ${index + 1}`}
                  className="w-20 h-20 object-cover rounded-lg border"
                />
              </div>

              {/* Assignment Info */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Image {index + 1}</span>
                  {assignment?.confidence && (
                    <Badge variant={
                      assignment.confidence === 'high' ? 'default' :
                      assignment.confidence === 'medium' ? 'secondary' : 'outline'
                    }>
                      {assignment.confidence} confidence
                    </Badge>
                  )}
                </div>

                {/* Sequential Mode Helper */}
                {isSequentialMode && expectedDress && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>Expected:</span>
                    <Badge variant="outline">
                      #{expectedDress.dress_number} - {expectedDress.color} ({expectedDress.dress_owner})
                    </Badge>
                    {isCorrectOrder && <Check className="h-4 w-4 text-green-500" />}
                  </div>
                )}

                {/* Dress Selection */}
                <div className="flex items-center gap-2">
                  <Select
                    value={assignment?.dressId || 'none'}
                    onValueChange={(value) => onAssignment(image.id, value === 'none' ? undefined : value)}
                  >
                    <SelectTrigger className="w-64">
                      <SelectValue placeholder="Select dress..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None selected</SelectItem>
                      {availableDresses.map((dress) => (
                        <SelectItem key={dress.id} value={dress.id}>
                          #{dress.dress_number} - {dress.color} ({dress.dress_owner})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {assignment?.dressId && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onAssignment(image.id, undefined)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Assignment Summary */}
                {assignedDress && (
                  <div className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                    <span className="text-green-600 font-medium">
                      Will be assigned to #{assignedDress.dress_number}
                    </span>
                    <span className="text-gray-500">
                      ({assignedDress.color}, {assignedDress.dress_owner})
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default ImageAssignmentGrid;
