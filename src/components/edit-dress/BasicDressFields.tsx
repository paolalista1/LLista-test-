
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface BasicDressFieldsProps {
  formData: any;
  setFormData: (data: any) => void;
  sizeOptions: string[];
}

const BasicDressFields: React.FC<BasicDressFieldsProps> = ({ formData, setFormData, sizeOptions }) => {
  const colorOptions = [
    'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Pink', 
    'Black', 'Brown', 'Beige', 'White', 'Grey', 'Denim', 'Multicolor', 'Silver', 'Gold'
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="edit-owner">Dress Owner *</Label>
          <Input
            id="edit-owner"
            value={formData.dress_owner}
            onChange={(e) => setFormData({ ...formData, dress_owner: e.target.value })}
            placeholder="Enter owner name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-owner-phone">Owner Phone Number</Label>
          <Input
            id="edit-owner-phone"
            value={formData.dress_owner_phone}
            onChange={(e) => setFormData({ ...formData, dress_owner_phone: e.target.value })}
            placeholder="Enter phone number"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="edit-color">Color *</Label>
          <Select value={formData.color || ''} onValueChange={(value) => setFormData({ ...formData, color: value === 'none' ? null : value })} required>
            <SelectTrigger>
              <SelectValue placeholder="Select color" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {colorOptions.map((color) => (
                <SelectItem key={color} value={color}>
                  {color}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-color-2">Second Color</Label>
          <Select value={formData.color_2_optional || ''} onValueChange={(value) => setFormData({ ...formData, color_2_optional: value === 'none' ? null : value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select second color" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {colorOptions.map((color) => (
                <SelectItem key={color} value={color}>
                  {color}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="edit-length">Length *</Label>
          <Select value={formData.length} onValueChange={(value) => setFormData({ ...formData, length: value === 'none' ? null : value })} required>
            <SelectTrigger>
              <SelectValue placeholder="Select length" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="Mini">Mini</SelectItem>
              <SelectItem value="Midi">Midi</SelectItem>
              <SelectItem value="Maxi">Maxi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-type">Type *</Label>
          <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value === 'none' ? null : value })} required>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="Dress">Dress</SelectItem>
              <SelectItem value="Top">Top</SelectItem>
              <SelectItem value="Skirt">Skirt</SelectItem>
              <SelectItem value="Set">Set</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-brand">Brand</Label>
          <Input
            id="edit-brand"
            value={formData.dress_brand}
            onChange={(e) => setFormData({ ...formData, dress_brand: e.target.value })}
            placeholder="Dress brand"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="edit-size">Size *</Label>
          <Select value={formData.dress_size} onValueChange={(value) => setFormData({ ...formData, dress_size: value === 'none' ? null : value })} required>
            <SelectTrigger>
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {sizeOptions.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-size-2">Second Size</Label>
          <Select value={formData.second_size_optional} onValueChange={(value) => setFormData({ ...formData, second_size_optional: value === 'none' ? null : value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select second size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {sizeOptions.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="edit-size-owner">Second Size Owner</Label>
          <Input
            id="edit-size-owner"
            value={formData.second_size_owner}
            onChange={(e) => setFormData({ ...formData, second_size_owner: e.target.value })}
            placeholder="Second size owner"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="edit-notes">Dress Notes</Label>
        <Textarea
          id="edit-notes"
          value={formData.dress_notes}
          onChange={(e) => setFormData({ ...formData, dress_notes: e.target.value })}
          placeholder="Add any notes about the dress (e.g., sheerer than appears, alterations made, etc.)"
          rows={3}
        />
      </div>
    </>
  );
};

export default BasicDressFields;
