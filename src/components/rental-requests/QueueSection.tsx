
import React from 'react';
import { Clock, Users, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { DressRequestWithDress } from '@/types/rentalRequests';
import RequestTypeBadge from './RequestTypeBadge';

interface QueueSectionProps {
  queuedRequests: DressRequestWithDress[];
}

const QueueSection: React.FC<QueueSectionProps> = ({ queuedRequests }) => {
  if (queuedRequests.length === 0) return null;

  return (
    <div className="mt-4 pt-4 border-t border-slate-200">
      <div className="flex items-center gap-2 mb-3">
        <Users className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-medium text-slate-700">
          Queue ({queuedRequests.length} waiting)
        </span>
      </div>
      
      <div className="space-y-2">
        {queuedRequests.map((request, index) => (
          <div key={request.id} className="bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-sm font-medium text-slate-600">
                  #{index + 2}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="font-medium text-slate-900">{request.customer_name}</div>
                    <RequestTypeBadge requestType={request.request_type} />
                  </div>
                  <div className="text-sm text-slate-600">{request.contact_info}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm text-slate-500">
                  <Clock className="h-3 w-3" />
                  {format(new Date(request.created_at), 'MMM d, h:mm a')}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Status: {request.request_status.replace('_', ' ')}
                </div>
              </div>
            </div>
            
            {request.questions_concerns && (
              <div className="mt-2 text-sm text-slate-600 bg-white p-2 rounded border">
                <strong>Questions:</strong> {request.questions_concerns}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-3 text-xs text-slate-500 bg-amber-50 p-2 rounded border border-amber-200">
        <div className="flex items-center gap-1">
          <AlertCircle className="h-3 w-3 text-amber-600" />
          <strong>Note:</strong> 
        </div>
        <div className="mt-1">
          When the primary request is processed, queued customers will be marked as "dress unavailable" and you'll need to manually contact them to inform them the dress is no longer available for this date.
        </div>
      </div>
    </div>
  );
};

export default QueueSection;
