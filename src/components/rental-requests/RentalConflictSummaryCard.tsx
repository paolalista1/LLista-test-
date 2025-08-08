import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Calendar } from 'lucide-react';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface RentalConflictSummaryCardProps {
  requests: DressRequestWithDress[];
}

const RentalConflictSummaryCard: React.FC<RentalConflictSummaryCardProps> = ({ requests }) => {
  // This would need to be enhanced to actually check against existing rentals
  // For now, we'll keep it simple and just show if there are urgent requests
  const urgentRequests = requests.filter(req => 
    req.priority_level === 'urgent' && 
    ['pending', 'owner_contacted', 'approved'].includes(req.request_status)
  );

  if (urgentRequests.length === 0) {
    return null;
  }

  return (
    <Card className="mb-6 border-amber-200 bg-amber-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-amber-800">
          <AlertTriangle className="h-5 w-5" />
          Urgent Requests Detected
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-4">
          <div className="text-2xl font-bold text-amber-700">{urgentRequests.length}</div>
          <div className="text-sm text-amber-600">Urgent Requests Need Attention</div>
        </div>
        
        <div className="space-y-2">
          {urgentRequests.slice(0, 3).map((request) => (
            <div key={request.id} className="bg-white p-3 rounded border border-amber-200">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="h-4 w-4 text-amber-600" />
                <span className="font-medium">{request.customer_name} • Dress #{request.dress.dress_number}</span>
              </div>
              <div className="text-sm text-amber-700">
                Requested for {new Date(request.preferred_rental_date).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RentalConflictSummaryCard;
