
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useQuery } from '@tanstack/react-query';
import DamagesDressDropdown from './DamagesDressDropdown';

interface DamageReportFormProps {
  onSuccess: () => void;
}

const DamageReportForm: React.FC<DamageReportFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    dress_id: '',
    damage_type: '',
    damage_description: '',
    cost: '',
    renter_name: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch dresses for the dropdown
  const { data: dresses = [], isLoading } = useQuery({
    queryKey: ['dresses-for-damage'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('dresses')
        .select('id, dress_number, color, length, type')
        .order('dress_number');
      
      if (error) throw new Error(error.message);
      
      return (data || []).map(dress => ({
        id: dress.id,
        dress_number: dress.dress_number,
        color: dress.color,
        length: dress.length,
        type: dress.type
      }));
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('damages')
        .insert({
          dress_id: formData.dress_id,
          damage_type: formData.damage_type,
          damage_description: formData.damage_description || null,
          cost: formData.cost ? parseFloat(formData.cost) : null,
          renter_name: formData.renter_name || null,
        });

      if (error) throw error;

      toast.success('Damage report submitted successfully');
      onSuccess();
    } catch (error) {
      console.error('Error submitting damage report:', error);
      toast.error('Failed to submit damage report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Report Damage</CardTitle>
            <Button variant="ghost" size="sm" onClick={onSuccess}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <DamagesDressDropdown
              dresses={dresses}
              value={formData.dress_id}
              onValueChange={(value) => setFormData({ ...formData, dress_id: value })}
              disabled={isLoading}
            />

            <div>
              <Label htmlFor="damage_type">Damage Type</Label>
              <Input
                id="damage_type"
                value={formData.damage_type}
                onChange={(e) => setFormData({ ...formData, damage_type: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="damage_description">Description (Optional)</Label>
              <Textarea
                id="damage_description"
                value={formData.damage_description}
                onChange={(e) => setFormData({ ...formData, damage_description: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="cost">Estimated Cost (Optional)</Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="renter_name">Renter Name (Optional)</Label>
              <Input
                id="renter_name"
                value={formData.renter_name}
                onChange={(e) => setFormData({ ...formData, renter_name: e.target.value })}
              />
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onSuccess} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? 'Submitting...' : 'Submit Report'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default DamageReportForm;
