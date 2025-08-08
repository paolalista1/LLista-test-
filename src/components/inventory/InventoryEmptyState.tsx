
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Package } from 'lucide-react';

const InventoryEmptyState: React.FC = () => {
  return (
    <Card className="border-2 border-primary bg-white">
      <CardContent className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No dresses found</h3>
        <p className="text-gray-500">Try adjusting your search or filters</p>
      </CardContent>
    </Card>
  );
};

export default InventoryEmptyState;
