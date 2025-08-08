
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DressRequestWithDress } from '@/types/rentalRequests';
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

interface RentalRequestCardProps {
  request: DressRequestWithDress;
  onUpdate: () => void;
}

const RentalRequestCard: React.FC<RentalRequestCardProps> = ({ request, onUpdate }) => {
  const [adminNotes, setAdminNotes] = useState(request.admin_notes || '');
  
  const updateStatusMutation = useUpdateRequestStatus();
  const convertToRentalMutation = useConvertToRental();
  const ownerContactMutation = useOwnerContactMutation();
  const { conflictInfo, checkConflicts, clearConflicts } = useDressRequestConflicts();

  // Check for conflicts when component mounts or when key data changes
  useEffect(() => {
    if (request.dress_id && request.preferred_rental_date && 
        ['pending', 'owner_contacted', 'approved'].includes(request.request_status)) {
      checkConflicts(request.dress_id, request.preferred_rental_date, request.id);
    }
  }, [request.dress_id, request.preferred_rental_date, request.request_status, request.id, checkConflicts]);

  const handleStatusUpdate = async (newStatus: DressRequestWithDress['request_status']) => {
    await updateStatusMutation.mutateAsync({
      requestId: request.id,
      status: newStatus,
      adminNotes: adminNotes
    });
    onUpdate();
  };

  const handleConvertToRental = async () => {
    // Check for conflicts one more time before converting
    if (conflictInfo.hasConflict && conflictInfo.conflictType === 'same-date-rental') {
      return; // Prevent conversion if there's a rental conflict
    }
    
    await convertToRentalMutation.mutateAsync(request);
    onUpdate();
  };

  const handleOwnerContacted = async () => {
    await ownerContactMutation.mutateAsync({
      requestId: request.id,
      contactNotes: `Owner contacted on ${format(new Date(), 'MMM d, yyyy')}`
    });
    onUpdate();
  };

  const handleOwnerConfirmed = async (confirmed: boolean) => {
    await ownerContactMutation.mutateAsync({
      requestId: request.id,
      confirmed,
      contactNotes: `Owner ${confirmed ? 'confirmed availability' : 'declined availability'} on ${format(new Date(), 'MMM d, yyyy')}`
    });
    onUpdate();
  };

  const isPending = updateStatusMutation.isPending || convertToRentalMutation.isPending || ownerContactMutation.isPending;

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <RentalRequestHeader request={request} />
      </CardHeader>

      <CardContent className="space-y-4">
        <ConflictWarningCard
          conflictInfo={conflictInfo}
          onDismiss={clearConflicts}
        />
        
        <RenterDetailsSection request={request} />
        <DressDetailsSection request={request} />
        <QuestionsSection request={request} />
        <OwnerDetailsSection request={request} />
        <OwnerProgressSection request={request} />
        <AdminNotesSection 
          request={request}
          adminNotes={adminNotes}
          setAdminNotes={setAdminNotes}
        />
        <ActionButtonsSection
          request={request}
          onOwnerContacted={handleOwnerContacted}
          onOwnerConfirmed={handleOwnerConfirmed}
          onStatusUpdate={handleStatusUpdate}
          onConvertToRental={handleConvertToRental}
          isPending={isPending}
          hasConflicts={conflictInfo.hasConflict}
        />
      </CardContent>
    </Card>
  );
};

export default RentalRequestCard;
