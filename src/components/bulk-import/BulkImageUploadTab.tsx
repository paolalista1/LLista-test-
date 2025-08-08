
import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useBulkImageUpload } from '@/hooks/useBulkImageUpload';
import BulkImageDropZone from './BulkImageDropZone';
import MatchingGameInterface from './MatchingGameInterface';

interface BulkImageUploadTabProps {
  onSuccess: () => void;
}

const BulkImageUploadTab: React.FC<BulkImageUploadTabProps> = ({ onSuccess }) => {
  const {
    uploadedImages,
    assignments,
    isProcessing,
    availableDresses,
    handleImageUpload,
    handleAssignment,
    handleBatchProcess,
    clearAll
  } = useBulkImageUpload({ onSuccess });

  const assignedCount = assignments.filter(a => a.dressId).length;
  const totalImages = uploadedImages.length;

  const handleRemoveImage = useCallback((imageId: string) => {
    handleAssignment(imageId, undefined);
  }, [handleAssignment]);

  return (
    <div className="space-y-6">
      {/* Available Dresses Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Available Dresses: {availableDresses.length}</CardTitle>
        </CardHeader>
      </Card>

      {/* Upload Zone */}
      {uploadedImages.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Bulk Image Upload - Manual Assignment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <BulkImageDropZone
              onImageUpload={handleImageUpload}
              isProcessing={isProcessing}
            />
          </CardContent>
        </Card>
      )}

      {/* Progress and Controls */}
      {totalImages > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {assignedCount === totalImages ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-blue-500" />
                )}
                <div>
                  <div className="font-medium">
                    {assignedCount} of {totalImages} images assigned
                  </div>
                  <div className="text-sm text-gray-600">
                    Drag images from left to dresses on right to assign
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  onClick={() => document.getElementById('bulk-image-input')?.click()}
                  variant="outline"
                  size="sm"
                  disabled={isProcessing}
                >
                  Add More Images
                </Button>
                
                <Button
                  onClick={clearAll}
                  variant="ghost"
                  size="sm"
                  disabled={isProcessing}
                >
                  Clear All
                </Button>
              </div>
            </div>

            {/* Process Button */}
            {assignedCount > 0 && (
              <div className="flex justify-center pt-4 border-t">
                <Button
                  onClick={handleBatchProcess}
                  disabled={isProcessing || assignedCount === 0}
                  size="lg"
                  className="min-w-48"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing {assignedCount} assignments...
                    </>
                  ) : (
                    `Process ${assignedCount} Assignment${assignedCount > 1 ? 's' : ''}`
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Matching Game Interface */}
      {uploadedImages.length > 0 && (
        <MatchingGameInterface
          uploadedImages={uploadedImages}
          assignments={assignments}
          availableDresses={availableDresses}
          onAssignmentChange={handleAssignment}
          onRemoveImage={handleRemoveImage}
          onSuccess={onSuccess}
        />
      )}

      {/* Hidden file input for adding more images */}
      <input
        id="bulk-image-input"
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          if (files.length > 0) {
            handleImageUpload(files);
          }
          e.target.value = '';
        }}
        className="hidden"
        disabled={isProcessing}
      />
    </div>
  );
};

export default BulkImageUploadTab;
