
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Clock, CheckCircle, XCircle, Calendar as CalendarSchedule } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { useOwnerRequests } from '@/hooks/useOwnerRequests';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

const OwnerRequestManager: React.FC = () => {
  const { data: requests, isLoading, error, refetch } = useOwnerRequests();
  const [expandedRequest, setExpandedRequest] = useState<string | null>(null);
  const [editingDropoff, setEditingDropoff] = useState<string | null>(null);
  const [dropoffDate, setDropoffDate] = useState<Date | undefined>();
  const [dropoffTime, setDropoffTime] = useState('');

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: { variant: 'secondary' as const, icon: Clock, text: 'Pending' },
      confirmed: { variant: 'default' as const, icon: CheckCircle, text: 'Confirmed' },
      declined: { variant: 'destructive' as const, icon: XCircle, text: 'Declined' },
      scheduled: { variant: 'outline' as const, icon: CalendarSchedule, text: 'Scheduled' },
    };
    
    const config = variants[status as keyof typeof variants] || variants.pending;
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {config.text}
      </Badge>
    );
  };

  const handleStatusUpdate = async (requestId: string, newStatus: string, ownerResponse?: string) => {
    try {
      const { error } = await supabase
        .from('owner_requests')
        .update({ 
          request_status: newStatus,
          ...(ownerResponse && { owner_response: ownerResponse })
        })
        .eq('id', requestId);

      if (error) throw error;

      toast.success(`Request ${newStatus}`);
      refetch();
    } catch (error) {
      console.error('Error updating request:', error);
      toast.error('Failed to update request');
    }
  };

  const handleScheduleDropoff = async (requestId: string) => {
    if (!dropoffDate || !dropoffTime) {
      toast.error('Please select both date and time');
      return;
    }

    const dropoffDateTime = new Date(dropoffDate);
    const [hours, minutes] = dropoffTime.split(':');
    dropoffDateTime.setHours(parseInt(hours), parseInt(minutes));

    try {
      const { error } = await supabase
        .from('owner_requests')
        .update({
          request_status: 'scheduled',
          dropoff_scheduled_time: dropoffDateTime.toISOString()
        })
        .eq('id', requestId);

      if (error) throw error;
      
      setEditingDropoff(null);
      setDropoffDate(undefined);
      setDropoffTime('');
      toast.success('Dropoff scheduled successfully');
      refetch();
    } catch (error) {
      console.error('Error scheduling dropoff:', error);
      toast.error('Failed to schedule dropoff');
    }
  };

  if (isLoading) return <p>Loading owner requests...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const pendingRequests = requests?.filter(r => r.request_status === 'pending') || [];
  const confirmedRequests = requests?.filter(r => r.request_status === 'confirmed') || [];
  const scheduledRequests = requests?.filter(r => r.request_status === 'scheduled') || [];

  return (
    <div className="space-y-6">
      {/* Pending Requests */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Pending Owner Responses ({pendingRequests.length})
        </h3>
        {pendingRequests.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-gray-500">
              No pending requests
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <Card key={request.id} className="border-l-4 border-l-yellow-500">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-sm">
                        Dress #{request.dresses?.dress_number} - {request.dresses?.dress_owner}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        Customer: {request.requester_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        Requested: {format(parseISO(request.created_at), 'MMM d, yyyy')}
                      </p>
                    </div>
                    {getStatusBadge(request.request_status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <strong>Dates:</strong> {(request.requested_dates as any)?.start} to {(request.requested_dates as any)?.end}
                  </div>
                  {request.notes && (
                    <div className="text-sm">
                      <strong>Notes:</strong> {request.notes}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleStatusUpdate(request.id, 'confirmed')}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Confirm
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleStatusUpdate(request.id, 'declined')}
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Decline
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Confirmed - Need Scheduling */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <CheckCircle className="h-5 w-5" />
          Ready to Schedule Drop-off ({confirmedRequests.length})
        </h3>
        {confirmedRequests.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-gray-500">
              No confirmed requests awaiting scheduling
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {confirmedRequests.map((request) => (
              <Card key={request.id} className="border-l-4 border-l-green-500">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-sm">
                        Dress #{request.dresses?.dress_number} - {request.dresses?.dress_owner}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        Customer: {request.requester_name}
                      </p>
                    </div>
                    {getStatusBadge(request.request_status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {editingDropoff === request.id ? (
                    <div className="space-y-3 p-3 bg-gray-50 rounded">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>Drop-off Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !dropoffDate && "text-muted-foreground"
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dropoffDate ? format(dropoffDate, 'MMM d, yyyy') : 'Pick date'}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={dropoffDate}
                                onSelect={setDropoffDate}
                                disabled={(date) => date < new Date()}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label>Time</Label>
                          <Input
                            type="time"
                            value={dropoffTime}
                            onChange={(e) => setDropoffTime(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleScheduleDropoff(request.id)}>
                          Schedule
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingDropoff(null)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button 
                      size="sm"
                      onClick={() => setEditingDropoff(request.id)}
                    >
                      <CalendarSchedule className="h-4 w-4 mr-1" />
                      Schedule Drop-off
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Scheduled Drop-offs */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <CalendarSchedule className="h-5 w-5" />
          Scheduled Drop-offs ({scheduledRequests.length})
        </h3>
        {scheduledRequests.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-gray-500">
              No scheduled drop-offs
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {scheduledRequests.map((request) => (
              <Card key={request.id} className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-sm">
                        Dress #{request.dresses?.dress_number} - {request.dresses?.dress_owner}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        Customer: {request.requester_name}
                      </p>
                      {request.dropoff_scheduled_time && (
                        <p className="text-sm font-medium text-blue-600">
                          Drop-off: {format(parseISO(request.dropoff_scheduled_time), 'MMM d, yyyy @ h:mm a')}
                        </p>
                      )}
                    </div>
                    {getStatusBadge(request.request_status)}
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerRequestManager;
