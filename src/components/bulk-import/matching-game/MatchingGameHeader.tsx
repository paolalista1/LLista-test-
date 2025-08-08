
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shuffle, CheckCircle, MousePointer } from 'lucide-react';

interface MatchingGameHeaderProps {
  assignedImages: number;
  totalImages: number;
  isProcessing: boolean;
  assignmentMode: 'drag' | 'click';
  selectedImageId: string | null;
  uniqueDressesCount: number;
  onProcessAssignments: () => void;
  onSetAssignmentMode: (mode: 'drag' | 'click') => void;
}

const MatchingGameHeader: React.FC<MatchingGameHeaderProps> = ({
  assignedImages,
  totalImages,
  isProcessing,
  assignmentMode,
  selectedImageId,
  uniqueDressesCount,
  onProcessAssignments,
  onSetAssignmentMode
}) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Shuffle className="h-5 w-5" />
          Manual Image Assignment ({assignedImages}/{totalImages} assigned)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 items-center">
          <Button 
            onClick={onProcessAssignments}
            disabled={assignedImages === 0 || isProcessing}
            className="flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            {isProcessing ? 'Processing...' : `Process ${assignedImages} Assignment${assignedImages !== 1 ? 's' : ''}`}
          </Button>
          
          <div className="flex items-center gap-2 ml-4">
            <Button
              variant={assignmentMode === 'drag' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onSetAssignmentMode('drag')}
            >
              Drag & Drop
            </Button>
            <Button
              variant={assignmentMode === 'click' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onSetAssignmentMode('click')}
            >
              <MousePointer className="h-4 w-4 mr-1" />
              Click Mode
            </Button>
          </div>
        </div>
        
        {assignmentMode === 'click' && (
          <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">
            Click an image to select it, then click a dress to assign it.
            {selectedImageId && ' Image selected - now click a dress to assign it.'}
          </div>
        )}
        
        {assignedImages > 0 && (
          <div className="text-sm text-gray-600">
            <Badge variant="secondary">{uniqueDressesCount} dresses</Badge> will receive new images
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MatchingGameHeader;
