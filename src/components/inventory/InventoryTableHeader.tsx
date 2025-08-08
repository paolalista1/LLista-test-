
import React from 'react';
import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

const InventoryTableHeader: React.FC = () => {
  return (
    <TableHeader>
      <TableRow className="h-[100px]">
        <TableHead className="w-8 text-base font-semibold py-4 px-3"></TableHead>
        <TableHead className="w-16 text-base font-semibold py-4 px-3">Img</TableHead>
        <TableHead className="w-20 text-base font-semibold py-4 px-3">Number</TableHead>
        <TableHead className="w-24 text-base font-semibold py-4 px-3">Colors</TableHead>
        <TableHead className="w-16 text-base font-semibold py-4 px-3">Length</TableHead>
        <TableHead className="w-16 text-base font-semibold py-4 px-3">Type</TableHead>
        <TableHead className="w-16 text-base font-semibold py-4 px-3">Size</TableHead>
        <TableHead className="w-24 text-base font-semibold py-4 px-3">Owner</TableHead>
        <TableHead className="w-24 text-base font-semibold py-4 px-3">Price</TableHead>
        <TableHead className="w-20 text-base font-semibold py-4 px-3">Rent/Sale</TableHead>
        <TableHead className="w-16 text-base font-semibold py-4 px-3">Try-On</TableHead>
        <TableHead className="w-24 text-base font-semibold py-4 px-3">Status</TableHead>
        <TableHead className="w-12 text-base font-semibold py-4 px-3">Edit</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default InventoryTableHeader;
