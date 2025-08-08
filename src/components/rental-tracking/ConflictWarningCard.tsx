
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, X } from 'lucide-react';
import { ConflictInfo } from '@/utils/rentalConflicts';

interface ConflictWarningCardProps {
  conflictInfo: ConflictInfo;
  onOverride: () => void;
  onDismiss: () => void;
}

const ConflictWarningCard: React.FC<ConflictWarningCardProps> = ({
  conflictInfo,
  onOverride,
  onDismiss
}) => {
  if (!conflictInfo.hasConflict) return null;

  const isError = conflictInfo.conflictType === 'same-day';

  return (
    <div className="relative">
      <Alert className={`border-2 shadow-lg ${
        isError 
          ? 'border-red-300 bg-red-50' 
          : 'border-amber-300 bg-amber-50'
      }`}>
        <AlertTriangle className={`h-5 w-5 ${
          isError 
            ? 'text-red-600' 
            : 'text-amber-600'
        }`} />
        <div className="flex justify-between items-start w-full">
          <div className="flex-1 pr-8">
            <div className={`font-semibold mb-2 ${
              isError 
                ? 'text-red-800' 
                : 'text-amber-800'
            }`}>
              {isError 
                ? '🚫 Date Already Booked' 
                : '⚠️ Consecutive Day Warning'}
            </div>
            <AlertDescription className={`mb-3 ${
              isError 
                ? 'text-red-700' 
                : 'text-amber-700'
            }`}>
              <strong>{conflictInfo.conflictDetails}</strong>
              {conflictInfo.conflictType === 'consecutive' && (
                <>
                  <br />
                  <span className="text-sm mt-1 block">
                    Back-to-back rentals can be challenging for dress pickup/return logistics.
                  </span>
                </>
              )}
            </AlertDescription>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onOverride}
                className={`font-medium ${
                  isError 
                    ? 'bg-red-100 hover:bg-red-200 text-red-800 border-red-300' 
                    : 'bg-amber-100 hover:bg-amber-200 text-amber-800 border-amber-300'
                }`}
              >
                {isError ? 'Override & Book' : 'Book Anyway'}
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onDismiss}
                className="text-gray-600 hover:text-gray-800"
              >
                Choose Different Date
              </Button>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className={`absolute top-2 right-2 h-6 w-6 p-0 hover:bg-gray-100 ${
              isError 
                ? 'text-red-600 hover:text-red-800' 
                : 'text-amber-600 hover:text-amber-800'
            }`}
            onClick={onDismiss}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </Alert>
    </div>
  );
};

export default ConflictWarningCard;
