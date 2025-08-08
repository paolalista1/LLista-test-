import React, { useMemo, useState } from 'react';
import { VariableSizeList as List } from 'react-window';
import { type Dress } from '@/lib/supabase';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody } from '@/components/ui/table';
import InventoryTableHeader from './InventoryTableHeader';
import InventoryTableRow from './InventoryTableRow';
import InventoryExpandedRow from './InventoryExpandedRow';
import InventoryEmptyState from './InventoryEmptyState';

interface VirtualizedInventoryGridProps {
  dresses: Dress[];
  onDressUpdate: () => void;
}

const ITEM_HEIGHT = 100; // Increased from 85px to 100px
const EXPANDED_ITEM_HEIGHT = 220;

const VirtualizedInventoryGrid: React.FC<VirtualizedInventoryGridProps> = ({ 
  dresses, 
  onDressUpdate 
}) => {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (dressId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(dressId)) {
      newExpanded.delete(dressId);
    } else {
      newExpanded.add(dressId);
    }
    setExpandedRows(newExpanded);
  };

  // Calculate dynamic heights based on expanded state
  const getItemSize = (index: number) => {
    const dress = dresses[index];
    return expandedRows.has(dress.id) ? EXPANDED_ITEM_HEIGHT : ITEM_HEIGHT;
  };

  // Memoized row renderer for performance
  const Row = React.memo(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const dress = dresses[index];
    const isExpanded = expandedRows.has(dress.id);

    return (
      <div style={style}>
        <InventoryTableRow
          dress={dress}
          isExpanded={isExpanded}
          onToggleExpanded={() => toggleRow(dress.id)}
          onDressUpdate={onDressUpdate}
        />
        {isExpanded && <InventoryExpandedRow dress={dress} />}
      </div>
    );
  });

  Row.displayName = 'VirtualizedRow';

  if (dresses.length === 0) {
    return <InventoryEmptyState />;
  }

  // Calculate total height with a reasonable max
  const maxHeight = Math.min(window.innerHeight - 200, 600);

  return (
    <Card className="border-2 border-primary bg-white">
      <CardContent className="p-0">
        <Table>
          <InventoryTableHeader />
        </Table>
        
        <div className="relative">
          <List
            height={maxHeight}
            width="100%"
            itemCount={dresses.length}
            itemSize={getItemSize}
            overscanCount={5}
          >
            {Row}
          </List>
        </div>
      </CardContent>
    </Card>
  );
};

export default VirtualizedInventoryGrid;
