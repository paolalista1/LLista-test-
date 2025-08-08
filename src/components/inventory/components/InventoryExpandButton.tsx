
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface InventoryExpandButtonProps {
  isExpanded: boolean;
  onToggleExpanded: () => void;
}

const InventoryExpandButton: React.FC<InventoryExpandButtonProps> = ({
  isExpanded,
  onToggleExpanded
}) => {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggleExpanded}
      className={`h-8 w-8 p-0 ${isExpanded ? 'bg-blue-100 text-blue-600' : 'hover:bg-blue-50'}`}
    >
      {isExpanded ? (
        <ChevronDown className="h-5 w-5" />
      ) : (
        <ChevronRight className="h-5 w-5" />
      )}
    </Button>
  );
};

export default InventoryExpandButton;
