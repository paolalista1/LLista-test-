
import React, { useState } from 'react';
import { type Dress } from '@/lib/supabase';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody } from '@/components/ui/table';
import InventoryTableHeader from './InventoryTableHeader';
import InventoryTableRow from './InventoryTableRow';
import InventoryExpandedRow from './InventoryExpandedRow';
import InventoryEmptyState from './InventoryEmptyState';

interface InventoryGridProps {
  dresses: Dress[];
  onDressUpdate: () => void;
}

const InventoryGrid: React.FC<InventoryGridProps> = ({ dresses, onDressUpdate }) => {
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

  if (dresses.length === 0) {
    return <InventoryEmptyState />;
  }

  return (
    <Card className="border-2 border-primary bg-white">
      <CardContent className="p-0">
        <Table>
          <InventoryTableHeader />
          <TableBody>
            {dresses.map((dress) => {
              const isExpanded = expandedRows.has(dress.id);
              
              return (
                <React.Fragment key={dress.id}>
                  <InventoryTableRow
                    dress={dress}
                    isExpanded={isExpanded}
                    onToggleExpanded={() => toggleRow(dress.id)}
                    onDressUpdate={onDressUpdate}
                  />
                  {isExpanded && <InventoryExpandedRow dress={dress} />}
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default InventoryGrid;
