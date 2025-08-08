import React from 'react';
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Edit } from 'lucide-react';
import { type Dress } from '@/lib/supabase';
import { useInventoryTableRow } from './hooks/useInventoryTableRow';
import InventoryRowStyleProvider from './components/InventoryRowStyleProvider';
import InventoryExpandButton from './components/InventoryExpandButton';
import InventoryColorTags from './components/InventoryColorTags';
import InventoryPriceDisplay from './components/InventoryPriceDisplay';
import InventorySizeDisplay from './components/InventorySizeDisplay';
import InventoryImagePreview from './InventoryImagePreview';
import EditDressForm from '@/components/EditDressForm';

interface InventoryTableRowProps {
  dress: Dress;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onDressUpdate: () => void;
}

const InventoryTableRow: React.FC<InventoryTableRowProps> = ({ 
  dress, 
  isExpanded, 
  onToggleExpanded, 
  onDressUpdate 
}) => {
  const {
    isEditDialogOpen,
    handleTryOnToggle,
    handleAvailabilityChange,
    handleRentSaleChange,
    handleEditClick,
    handleEditSuccess,
    getAvailabilityStatus
  } = useInventoryTableRow(dress, onDressUpdate);

  const availabilityStatus = getAvailabilityStatus();
  const isStrikethrough = availabilityStatus === 'unavailable' || availabilityStatus === 'sold';

  return (
    <>
      <InventoryRowStyleProvider 
        dress={dress} 
        getAvailabilityStatus={getAvailabilityStatus}
      >
        {({ rowBackground, isStrikethrough, textStyle }) => (
          <TableRow className={`${rowBackground} ${isStrikethrough ? 'opacity-60' : ''} transition-colors h-[100px]`}>
            <TableCell className="py-4 px-3 w-8">
              <InventoryExpandButton 
                isExpanded={isExpanded}
                onToggleExpanded={onToggleExpanded}
              />
            </TableCell>
            
            <TableCell className="py-4 px-3 w-16">
              <InventoryImagePreview 
                imageUrl={dress.dress_image_url} 
                dressNumber={dress.dress_number}
                className="w-20 h-20"
                enableLazyLoading={false}
              />
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-20 font-semibold text-lg ${textStyle}`}>
              {dress.dress_number}
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-24`}>
              <InventoryColorTags dress={dress} textStyle={textStyle} />
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-16 text-base ${textStyle}`}>
              {dress.length || '-'}
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-16 text-base ${textStyle}`}>
              {dress.type || '-'}
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-16`}>
              <InventorySizeDisplay dress={dress} textStyle={textStyle} />
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-24 text-base ${textStyle}`}>
              {dress.dress_owner}
            </TableCell>
            
            <TableCell className={`py-4 px-3 w-24 font-bold`}>
              <InventoryPriceDisplay dress={dress} textStyle={textStyle} />
            </TableCell>
            
            <TableCell className="py-4 px-3 w-20">
              <Select
                value={dress.rent_or_sale || 'rent'}
                onValueChange={handleRentSaleChange}
                disabled={isStrikethrough}
              >
                <SelectTrigger className="w-full h-10 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="sale">Sale</SelectItem>
                  <SelectItem value="both">Both</SelectItem>
                </SelectContent>
              </Select>
            </TableCell>
            
            <TableCell className="py-4 px-3 w-16">
              <div className="flex justify-center">
                <Checkbox
                  checked={dress.try_on_availability}
                  onCheckedChange={(checked) => handleTryOnToggle(!!checked)}
                  disabled={isStrikethrough}
                  className="w-5 h-5"
                />
              </div>
            </TableCell>
            
            <TableCell className="py-4 px-3 w-24">
              <Select
                value={availabilityStatus}
                onValueChange={handleAvailabilityChange}
              >
                <SelectTrigger className="w-full h-10 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="unavailable">Unavailable</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </TableCell>
            
            <TableCell className="py-4 px-3 w-12">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEditClick}
                className="h-10 w-10 p-0"
              >
                <Edit className="h-5 w-5" />
              </Button>
            </TableCell>
          </TableRow>
        )}
      </InventoryRowStyleProvider>
      
      {isEditDialogOpen && (
        <EditDressForm
          dress={dress}
          onSuccess={handleEditSuccess}
        />
      )}
    </>
  );
};

export default InventoryTableRow;
