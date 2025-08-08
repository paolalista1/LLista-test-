
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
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
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface AvailabilityRequestFormProps {
  onSuccess: () => void;
}

const AvailabilityRequestForm: React.FC<AvailabilityRequestFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    dress_id: '',
    requester_name: '',
    start_date: undefined as Date | undefined,
    end_date: undefined as Date | undefined,
    notes: '',
  });

  const { data: dresses } = useQuery({
    queryKey: ['dresses-for-requests'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('dresses')
        .select('id, dress_number, dress_owner')
        .eq('rental_availability', true)
        .order('dress_number');
      
      if (error) throw error;
      return data;
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.dress_id || !formData.requester_name || !formData.start_date || !formData.end_date) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const { error } = await supabase
        .from('owner_requests')
        .insert({
          dress_id: formData.dress_id,
          requested_dates: {
            start: format(formData.start_date, 'yyyy-MM-dd'),
            end: format(formData.end_date, 'yyyy-MM-dd')
          },
          requester_name: formData.requester_name,
          notes: formData.notes || null,
        });

      if (error) throw error;

      toast.success('Availability request sent to owner');
      onSuccess();
      setFormData({
        dress_id: '',
        requester_name: '',
        start_date: undefined,
        end_date: undefined,
        notes: '',
      });
    } catch (error) {
      console.error('Error creating availability request:', error);
      toast.error('Failed to send availability request');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="dress">Dress *</Label>
        <Select value={formData.dress_id} onValueChange={(value) => setFormData({ ...formData, dress_id: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select a dress" />
          </SelectTrigger>
          <SelectContent>
            {dresses?.map((dress) => (
              <SelectItem key={dress.id} value={dress.id}>
                Dress #{dress.dress_number} - {dress.dress_owner}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="requester_name">Customer Name *</Label>
        <Input
          id="requester_name"
          value={formData.requester_name}
          onChange={(e) => setFormData({ ...formData, requester_name: e.target.value })}
          placeholder="Enter customer name"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Start Date *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.start_date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.start_date ? format(formData.start_date, 'MMM d, yyyy') : 'Pick a date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.start_date}
                onSelect={(date) => setFormData({ ...formData, start_date: date })}
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <Label>End Date *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.end_date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.end_date ? format(formData.end_date, 'MMM d, yyyy') : 'Pick a date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.end_date}
                onSelect={(date) => setFormData({ ...formData, end_date: date })}
                disabled={(date) => date < new Date() || (formData.start_date && date < formData.start_date)}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any special requirements or notes..."
          rows={3}
        />
      </div>

      <Button type="submit" className="w-full">
        Send Availability Request
      </Button>
    </form>
  );
};

export default AvailabilityRequestForm;
