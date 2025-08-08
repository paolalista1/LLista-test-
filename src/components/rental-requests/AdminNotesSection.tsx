
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface AdminNotesSectionProps {
  request: DressRequestWithDress;
  adminNotes: string;
  setAdminNotes: (notes: string) => void;
}

const AdminNotesSection: React.FC<AdminNotesSectionProps> = ({ 
  request, 
  adminNotes, 
  setAdminNotes 
}) => {
  const [isNotesExpanded, setIsNotesExpanded] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">Admin Notes</span>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setIsNotesExpanded(!isNotesExpanded)}
        >
          {isNotesExpanded ? 'Collapse' : 'Add Notes'}
        </Button>
      </div>
      {(isNotesExpanded || adminNotes) && (
        <Textarea
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          placeholder="Add internal notes about this request..."
          className="text-sm"
          rows={3}
        />
      )}
    </div>
  );
};

export default AdminNotesSection;
