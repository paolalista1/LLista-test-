
import React from 'react';
import InventoryImagePreview from '@/components/inventory/InventoryImagePreview';
import { DressRequestWithDress } from '@/types/rentalRequests';

interface DressDetailsSectionProps {
  request: DressRequestWithDress;
}

const DressDetailsSection: React.FC<DressDetailsSectionProps> = ({ request }) => {
  return (
    <div className="bg-slate-50 p-4 rounded-lg">
      <div className="text-sm font-medium text-slate-900 mb-3">Requested Dress</div>
      <div className="flex items-center gap-4">
        <InventoryImagePreview 
          imageUrl={request.dress.dress_image_url}
          dressNumber={request.dress.dress_number}
          className="w-16 h-16"
          enableLazyLoading={false}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="font-semibold text-lg">#{request.dress.dress_number}</div>
            <div className="text-sm text-slate-600">
              {request.dress.color} • {request.dress.type}
            </div>
            {request.dress.rent_price && (
              <span className="ml-2 font-medium">${request.dress.rent_price}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DressDetailsSection;
