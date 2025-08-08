
import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, X, MessageSquare, ArrowRight, AlertTriangle } from 'lucide-react';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface ActionButtonsSectionProps {
  request: DressRequestWithDress;
  onOwnerContacted: () => void;
  onOwnerConfirmed: (confirmed: boolean) => void;
  onStatusUpdate: (status: DressRequestWithDress['request_status']) => void;
  onConvertToRental: () => void;
  isPending: boolean;
  hasConflicts?: boolean;
}

const ActionButtonsSection: React.FC<ActionButtonsSectionProps> = ({
  request,
  onOwnerContacted,
  onOwnerConfirmed,
  onStatusUpdate,
  onConvertToRental,
  isPending,
  hasConflicts = false
}) => {
  const isCompleted = ['converted_to_rental', 'rejected'].includes(request.request_status);
  const isTryOn = request.request_type === 'try_on';
  
  if (isCompleted) {
    return null;
  }

  const getActionButtons = () => {
    switch (request.request_status) {
      case 'pending':
        return (
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={onOwnerContacted}
              disabled={isPending}
              className="flex items-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              Owner Contacted
            </Button>
            <Button
              variant="destructive"
              onClick={() => onStatusUpdate('rejected')}
              disabled={isPending}
              className="flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              {isTryOn ? 'Decline Try-On' : 'Reject'}
            </Button>
          </div>
        );

      case 'owner_contacted':
        return (
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => onOwnerConfirmed(true)}
              disabled={isPending}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
            >
              <Check className="h-4 w-4" />
              {isTryOn ? 'Try-On Confirmed' : 'Owner Confirmed'}
            </Button>
            <Button
              variant="destructive"
              onClick={() => onOwnerConfirmed(false)}
              disabled={isPending}
              className="flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              Not Available
            </Button>
          </div>
        );

      case 'approved':
        return (
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={onConvertToRental}
              disabled={isPending || hasConflicts}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
            >
              <ArrowRight className="h-4 w-4" />
              {isTryOn ? 'Convert to Appointment' : 'Create Rental'}
              {hasConflicts && <AlertTriangle className="h-4 w-4 ml-1" />}
            </Button>
            <Button
              variant="destructive"
              onClick={() => onStatusUpdate('rejected')}
              disabled={isPending}
              className="flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              {isTryOn ? 'Cancel Try-On' : 'Reject'}
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <div className="text-sm font-medium mb-3">Actions</div>
      {hasConflicts && (
        <div className="mb-3 text-sm text-amber-700 bg-amber-50 p-2 rounded flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" />
          Review conflicts above before proceeding
        </div>
      )}
      {getActionButtons()}
    </div>
  );
};

export default ActionButtonsSection;
