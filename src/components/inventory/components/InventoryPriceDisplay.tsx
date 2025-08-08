
import React from 'react';
import { type Dress } from '@/lib/supabase';

interface InventoryPriceDisplayProps {
  dress: Dress;
  textStyle?: string;
}

const InventoryPriceDisplay: React.FC<InventoryPriceDisplayProps> = ({ dress, textStyle = '' }) => {
  return (
    <div className={textStyle}>
      <div className="text-base">R: ${dress.rent_price}</div>
      {dress.sale_price && (
        <div className="text-base text-gray-600">S: ${dress.sale_price}</div>
      )}
    </div>
  );
};

export default InventoryPriceDisplay;
