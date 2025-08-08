
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type Dress } from '@/lib/supabase';
import DressCard from '../DressCard';

interface DressesSectionProps {
  availableDresses: Dress[];
  dropTargetDressId: string | null;
  assignmentMode: 'drag' | 'click';
  assignmentsByDress: Record<string, number>;
  onDressDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDressDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, dressId: string) => void;
  onDressClick: (dressId: string) => void;
  onSetDropTargetDressId: (dressId: string | null) => void;
}

const DressesSection: React.FC<DressesSectionProps> = ({
  availableDresses,
  dropTargetDressId,
  assignmentMode,
  assignmentsByDress,
  onDressDragOver,
  onDressDragLeave,
  onDrop,
  onDressClick,
  onSetDropTargetDressId
}) => {
  console.log('DressesSection received availableDresses:', availableDresses.length, availableDresses.map(d => d.dress_number));

  return (
    <Card className="h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Available Dresses ({availableDresses.length})</CardTitle>
        <p className="text-sm text-gray-600">
          {assignmentMode === 'drag' ? 'Drop images here to assign them' : 'Click a dress to assign the selected image'}
        </p>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] w-full">
          <div className="space-y-3 pr-3">
            {availableDresses.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No dresses available for image assignment.</p>
                <p className="text-sm mt-2">All dresses may already have images assigned.</p>
              </div>
            ) : (
              availableDresses.map((dress) => (
                <DressCard
                  key={dress.id}
                  dress={dress}
                  isDropTarget={dropTargetDressId === dress.id}
                  assignmentMode={assignmentMode}
                  onDragOver={(e) => {
                    onDressDragOver(e);
                    onSetDropTargetDressId(dress.id);
                  }}
                  onDragLeave={onDressDragLeave}
                  onDrop={(e) => onDrop(e, dress.id)}
                  onClick={() => onDressClick(dress.id)}
                  assignedImageCount={assignmentsByDress[dress.id] || 0}
                />
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default DressesSection;
