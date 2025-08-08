
import React from 'react';
import { type Dress } from '@/lib/supabase';

interface InventoryColorTagsProps {
  dress: Dress;
  textStyle?: string;
}

const InventoryColorTags: React.FC<InventoryColorTagsProps> = ({ dress, textStyle = '' }) => {
  return (
    <div className={`flex flex-wrap gap-1 text-base ${textStyle}`}>
      {dress.color && <span className="text-base">{dress.color}</span>}
      {dress.color_2_optional && <span className="text-base">/{dress.color_2_optional}</span>}
    </div>
  );
};

export default InventoryColorTags;
