
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, X } from 'lucide-react';
import { DressRequestConflictInfo } from '@/utils/dressRequestConflicts';

interface ConflictWarningCardProps {
  conflictInfo: DressRequestConflictInfo;
  onDismiss: () => void;
  showActions?: boolean;
}

const ConflictWarningCard: React.FC<ConflictWarningCardProps> = ({
  conflictInfo,
  onDismiss,
  showActions = true
}) => {
  // Only show for rental conflicts, not request conflicts (those are handled by queue)
  if (!conflictInfo.hasConflict || conflictInfo.conflictType !== 'same-date-rental') {
    return null;
  }

  return (
    <div className="relative mb-4">
      <Alert className="border-2 shadow-lg border-red-300 bg-red-50">
        <AlertTriangle className="h-5 w-5 text-red-600" />
        <div className="flex justify-between items-start w-full">
          <div className="flex-1 pr-8">
            <div className="font-semibold mb-2 text-red-800">
              🚫 Date Already Booked
            </div>
            <AlertDescription className="mb-3 text-red-700">
              <strong>{conflictInfo.conflictDetails}</strong>
            </AlertDescription>
          </div>
          {showActions && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 h-6 w-6 p-0 hover:bg-gray-100 text-red-600 hover:text-red-800"
              onClick={onDismiss}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </Alert>
    </div>
  );
};

export default ConflictWarningCard;
