
import React from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Edit } from 'lucide-react';
import { type Dress } from '@/lib/supabase';

interface InventoryControlsGroupProps {
  dress: Dress;
  isStrikethrough: boolean;
  availabilityStatus: string;
  onRentSaleChange: (value: string) => void;
  onTryOnToggle: (checked: boolean) => void;
  onAvailabilityChange: (value: string) => void;
  onEditClick: () => void;
}

const InventoryControlsGroup: React.FC<InventoryControlsGroupProps> = ({
  dress,
  isStrikethrough,
  availabilityStatus,
  onRentSaleChange,
  onTryOnToggle,
  onAvailabilityChange,
  onEditClick
}) => {
  return (
    <>
      <Select
        value={dress.rent_or_sale || 'rent'}
        onValueChange={onRentSaleChange}
        disabled={isStrikethrough}
      >
        <SelectTrigger className="w-20 h-9 text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="rent">Rent</SelectItem>
          <SelectItem value="sale">Sale</SelectItem>
          <SelectItem value="both">Both</SelectItem>
        </SelectContent>
      </Select>

      <Checkbox
        checked={dress.try_on_availability}
        onCheckedChange={(checked) => onTryOnToggle(!!checked)}
        disabled={isStrikethrough}
        className="w-5 h-5"
      />

      <Select
        value={availabilityStatus}
        onValueChange={onAvailabilityChange}
      >
        <SelectTrigger className="w-28 h-9 text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="available">Available</SelectItem>
          <SelectItem value="unavailable">Unavailable</SelectItem>
          <SelectItem value="sold">Sold</SelectItem>
        </SelectContent>
      </Select>

      <Button
        variant="ghost"
        size="sm"
        onClick={onEditClick}
        className="h-9 w-9 p-0"
      >
        <Edit className="h-4 w-4" />
      </Button>
    </>
  );
};

export default InventoryControlsGroup;
