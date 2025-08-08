
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Calendar, Users } from 'lucide-react';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface ConflictSummaryCardProps {
  requests: DressRequestWithDress[];
}

const ConflictSummaryCard: React.FC<ConflictSummaryCardProps> = ({ requests }) => {
  // Group requests by dress and date to find potential conflicts
  const conflictGroups = requests
    .filter(req => ['pending', 'owner_contacted', 'approved'].includes(req.request_status))
    .reduce((groups, request) => {
      const key = `${request.dress_id}-${request.preferred_rental_date}`;
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(request);
      return groups;
    }, {} as Record<string, DressRequestWithDress[]>);

  const conflicts = Object.values(conflictGroups).filter(group => group.length > 1);
  const totalConflictingRequests = conflicts.reduce((sum, group) => sum + group.length, 0);

  if (conflicts.length === 0) {
    return null;
  }

  return (
    <Card className="mb-6 border-amber-200 bg-amber-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-amber-800">
          <AlertTriangle className="h-5 w-5" />
          Potential Conflicts Detected
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-700">{conflicts.length}</div>
            <div className="text-sm text-amber-600">Conflicting Dates</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-700">{totalConflictingRequests}</div>
            <div className="text-sm text-amber-600">Requests Affected</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-700">
              {conflicts.filter(group => group.some(req => req.request_status === 'approved')).length}
            </div>
            <div className="text-sm text-amber-600">Need Immediate Attention</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="text-sm font-medium text-amber-800 mb-2">Conflicts Summary:</div>
          {conflicts.slice(0, 3).map((group, index) => {
            const dress = group[0].dress;
            const date = group[0].preferred_rental_date;
            const sortedGroup = group.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
            const firstRequester = sortedGroup[0];
            
            return (
              <div key={index} className="bg-white p-3 rounded border border-amber-200">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="h-4 w-4 text-amber-600" />
                  <span className="font-medium">Dress #{dress.dress_number} on {new Date(date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-amber-700">
                  <Users className="h-4 w-4" />
                  <span>{group.length} requests • Priority: {firstRequester.customer_name} (first request)</span>
                </div>
              </div>
            );
          })}
          {conflicts.length > 3 && (
            <div className="text-sm text-amber-600 text-center py-2">
              ... and {conflicts.length - 3} more conflicts
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ConflictSummaryCard;
