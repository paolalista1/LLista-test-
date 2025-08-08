
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface ParticipantInfoProps {
  appointmentType: string;
  participantName: string;
  renterEmail: string;
  onParticipantNameChange: (value: string) => void;
  onRenterEmailChange: (value: string) => void;
}

const ParticipantInfo: React.FC<ParticipantInfoProps> = ({
  appointmentType,
  participantName,
  renterEmail,
  onParticipantNameChange,
  onRenterEmailChange
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>
          {appointmentType === 'rental' ? 'Renter Name *' : 'Participant Name *'}
        </Label>
        <Input
          value={participantName}
          onChange={(e) => onParticipantNameChange(e.target.value)}
          placeholder={appointmentType === 'rental' ? 'Enter renter name' : 'Enter participant name'}
        />
      </div>
      {appointmentType === 'rental' && (
        <div className="space-y-2">
          <Label>Renter Email *</Label>
          <Input
            type="email"
            value={renterEmail}
            onChange={(e) => onRenterEmailChange(e.target.value)}
            placeholder="Enter renter email"
          />
        </div>
      )}
    </div>
  );
};

export default ParticipantInfo;
