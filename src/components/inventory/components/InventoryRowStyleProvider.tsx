
import React from 'react';
import { type Dress } from '@/lib/supabase';

interface InventoryRowStyleProviderProps {
  dress: Dress;
  getAvailabilityStatus: () => string;
  children: (styleProps: {
    rowBackground: string;
    isStrikethrough: boolean;
    textStyle: string;
  }) => React.ReactNode;
}

const InventoryRowStyleProvider: React.FC<InventoryRowStyleProviderProps> = ({
  dress,
  getAvailabilityStatus,
  children
}) => {
  const availabilityStatus = getAvailabilityStatus();
  const isStrikethrough = availabilityStatus === 'unavailable' || availabilityStatus === 'sold';
  
  const getRowBackground = () => {
    if (availabilityStatus === 'sold') return 'bg-red-50 hover:bg-red-100';
    if (availabilityStatus === 'unavailable') return 'bg-yellow-50 hover:bg-yellow-100';
    return 'hover:bg-green-50';
  };

  const textStyle = isStrikethrough ? 'line-through text-gray-500' : '';

  return (
    <>
      {children({
        rowBackground: getRowBackground(),
        isStrikethrough,
        textStyle
      })}
    </>
  );
};

export default InventoryRowStyleProvider;
