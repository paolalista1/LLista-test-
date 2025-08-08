
import React from 'react';
import { type Dress } from '@/lib/supabase';

interface InventorySizeDisplayProps {
  dress: Dress;
  textStyle?: string;
}

const InventorySizeDisplay: React.FC<InventorySizeDisplayProps> = ({ dress, textStyle = '' }) => {
  return (
    <div className={`flex gap-1 text-base ${textStyle}`}>
      {dress.dress_size && <span>{dress.dress_size}</span>}
      {dress.second_size_optional && <span>/{dress.second_size_optional}</span>}
    </div>
  );
};

export default InventorySizeDisplay;
