
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { GroupedDressRequest } from '@/hooks/useGroupedDressRequests';
import { useUpdateRequestStatus, useConvertToRental, useOwnerContactMutation } from '@/hooks/useDressRequests';
import { useDressRequestConflicts } from '@/hooks/useDressRequestConflicts';
import { format } from 'date-fns';
import RentalRequestHeader from './RentalRequestHeader';
import RenterDetailsSection from './RenterDetailsSection';
import DressDetailsSection from './DressDetailsSection';
import QuestionsSection from './QuestionsSection';
import OwnerDetailsSection from './OwnerDetailsSection';
import OwnerProgressSection from './OwnerProgressSection';
import AdminNotesSection from './AdminNotesSection';
import ActionButtonsSection from './ActionButtonsSection';
import ConflictWarningCard from './ConflictWarningCard';
import QueueSection from './QueueSection';

interface GroupedRentalRequestCardProps {
  groupedRequest: GroupedDressRequest;
  onUpdate: () => void;
}

const GroupedRentalRequestCard: React.FC<GroupedRentalRequestCardProps> = ({ 
  groupedRequest, 
  onUpdate 
}) => {
  const { primaryRequest, queuedRequests, totalRequests } = groupedRequest;
  const [adminNotes, setAdminNotes] = useState(primaryRequest.admin_notes || '');
  
  const updateStatusMutation = useUpdateRequestStatus();
  const convertToRentalMutation = useConvertToRental();
  const ownerContactMutation = useOwnerContactMutation();
  const { conflictInfo, checkConflicts, clearConflicts } = useDressRequestConflicts();

  // Only check for rental conflicts (not request conflicts since queue handles those)
  useEffect(() => {
    if (primaryRequest.dress_id && primaryRequest.preferred_rental_date && 
        ['pending', 'owner_contacted', 'approved'].includes(primaryRequest.request_status)) {
      checkConflicts(primaryRequest.dress_id, primaryRequest.preferred_rental_date, primaryRequest.id);
    }
  }, [primaryRequest.dress_id, primaryRequest.preferred_rental_date, primaryRequest.request_status, primaryRequest.id, checkConflicts]);

  const handleStatusUpdate = async (newStatus: typeof primaryRequest.request_status) => {
    await updateStatusMutation.mutateAsync({
      requestId: primaryRequest.id,
      status: newStatus,
      adminNotes: adminNotes
    });
    onUpdate();
  };

  const handleConvertToRental = async () => {
    // Only check for rental conflicts (not request conflicts)
    if (conflictInfo.hasConflict && conflictInfo.conflictType === 'same-date-rental') {
      return;
    }
    
    await convertToRentalMutation.mutateAsync(primaryRequest);
    onUpdate();
  };

  const handleOwnerContacted = async () => {
    await ownerContactMutation.mutateAsync({
      requestId: primaryRequest.id,
      contactNotes: `Owner contacted on ${format(new Date(), 'MMM d, yyyy')}`
    });
    onUpdate();
  };

  const handleOwnerConfirmed = async (confirmed: boolean) => {
    await ownerContactMutation.mutateAsync({
      requestId: primaryRequest.id,
      confirmed,
      contactNotes: `Owner ${confirmed ? 'confirmed availability' : 'declined availability'} on ${format(new Date(), 'MMM d, yyyy')}`
    });
    onUpdate();
  };

  const isPending = updateStatusMutation.isPending || convertToRentalMutation.isPending || ownerContactMutation.isPending;

  // Only show rental conflicts, not request conflicts
  const hasRentalConflict = conflictInfo.hasConflict && conflictInfo.conflictType === 'same-date-rental';

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <RentalRequestHeader request={primaryRequest} />
          {totalRequests > 1 && (
            <div className="text-sm text-slate-600 bg-blue-50 px-3 py-1 rounded-full">
              {totalRequests} in queue
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {hasRentalConflict && (
          <ConflictWarningCard
            conflictInfo={conflictInfo}
            onDismiss={clearConflicts}
          />
        )}
        
        <RenterDetailsSection request={primaryRequest} />
        <DressDetailsSection request={primaryRequest} />
        <QuestionsSection request={primaryRequest} />
        <OwnerDetailsSection request={primaryRequest} />
        <OwnerProgressSection request={primaryRequest} />
        <AdminNotesSection 
          request={primaryRequest}
          adminNotes={adminNotes}
          setAdminNotes={setAdminNotes}
        />
        
        <QueueSection queuedRequests={queuedRequests} />
        
        <ActionButtonsSection
          request={primaryRequest}
          onOwnerContacted={handleOwnerContacted}
          onOwnerConfirmed={handleOwnerConfirmed}
          onStatusUpdate={handleStatusUpdate}
          onConvertToRental={handleConvertToRental}
          isPending={isPending}
          hasConflicts={hasRentalConflict}
        />
      </CardContent>
    </Card>
  );
};

export default GroupedRentalRequestCard;
