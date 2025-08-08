
import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface OwnerProgressSectionProps {
  request: DressRequestWithDress;
}

const OwnerProgressSection: React.FC<OwnerProgressSectionProps> = ({ request }) => {
  const getOwnerStatusSteps = () => {
    const steps = [
      { key: 'contact', label: 'Contact Owner', completed: ['owner_contacted', 'approved', 'converted_to_rental'].includes(request.request_status) },
      { key: 'confirm', label: 'Owner Confirms', completed: ['approved', 'converted_to_rental'].includes(request.request_status) },
      { key: 'complete', label: 'Ready for Rental', completed: request.request_status === 'converted_to_rental' }
    ];
    return steps;
  };

  if (['converted_to_rental', 'rejected'].includes(request.request_status)) {
    return null;
  }

  return (
    <div>
      <div className="text-sm font-medium mb-3">Owner Confirmation Progress</div>
      <div className="flex items-center gap-4">
        {getOwnerStatusSteps().map((step, index) => (
          <div key={step.key} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
              step.completed ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'
            }`}>
              {step.completed ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
            </div>
            <span className={`text-sm ${step.completed ? 'text-green-600 font-medium' : 'text-slate-500'}`}>
              {step.label}
            </span>
            {index < getOwnerStatusSteps().length - 1 && (
              <div className="w-8 h-px bg-slate-200 mx-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OwnerProgressSection;
