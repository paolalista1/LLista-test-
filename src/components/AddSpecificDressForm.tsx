
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface AddSpecificDressFormProps {
  dressNumber: string;
  onSuccess: () => void;
  onCancel: () => void;
}

const AddSpecificDressForm: React.FC<AddSpecificDressFormProps> = ({ 
  dressNumber, 
  onSuccess, 
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    color: '',
    dress_notes: '',
    dress_owner: '',
    rent_price: '',
    size: '',
    rent_or_sale: 'rent',
    rental_availability: true,
    try_on_availability: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.dress_owner || !formData.rent_price) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('dresses')
        .insert({
          dress_number: dressNumber,
          color: formData.color || null,
          dress_notes: formData.dress_notes || null,
          dress_owner: formData.dress_owner,
          rent_price: parseFloat(formData.rent_price),
          size: formData.size || null,
          rent_or_sale: formData.rent_or_sale,
          rental_availability: formData.rental_availability,
          try_on_availability: formData.try_on_availability,
          profit_percentage_owner: 70,
          profit_percentage_company: 30
        });

      if (error) throw error;

      toast.success(`Dress ${dressNumber} added successfully!`);
      onSuccess();
    } catch (error) {
      console.error('Error adding dress:', error);
      toast.error('Failed to add dress');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-sm text-gray-600 mb-4">
        Adding dress number: <strong>{dressNumber}</strong>
      </div>

      <div className="space-y-2">
        <Label htmlFor="color">Color</Label>
        <Input
          id="color"
          value={formData.color}
          onChange={(e) => setFormData({ ...formData, color: e.target.value })}
          placeholder="Enter dress color"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="owner">Owner Name *</Label>
        <Input
          id="owner"
          value={formData.dress_owner}
          onChange={(e) => setFormData({ ...formData, dress_owner: e.target.value })}
          placeholder="Enter owner name"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price">Rent Price *</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            value={formData.rent_price}
            onChange={(e) => setFormData({ ...formData, rent_price: e.target.value })}
            placeholder="0.00"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="size">Size</Label>
          <Input
            id="size"
            value={formData.size}
            onChange={(e) => setFormData({ ...formData, size: e.target.value })}
            placeholder="e.g., S, M, L, XL"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={formData.dress_notes}
          onChange={(e) => setFormData({ ...formData, dress_notes: e.target.value })}
          placeholder="Enter dress notes"
          rows={3}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="rental-availability"
            checked={formData.rental_availability}
            onCheckedChange={(checked) => setFormData({ ...formData, rental_availability: checked })}
          />
          <Label htmlFor="rental-availability">Available for Rent</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="try-on"
            checked={formData.try_on_availability}
            onCheckedChange={(checked) => setFormData({ ...formData, try_on_availability: checked })}
          />
          <Label htmlFor="try-on">Available for Try-On</Label>
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? 'Adding...' : `Add Dress ${dressNumber}`}
        </Button>
      </div>
    </form>
  );
};

export default AddSpecificDressForm;
