
import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Shirt } from 'lucide-react';
import { type Dress } from '@/lib/supabase';
import DressCard from './DressCard';

interface ImageAssignment {
  imageId: string;
  dressId?: string;
  confidence?: 'high' | 'medium' | 'low';
}

interface DressesPanelProps {
  availableDresses: Dress[];
  assignments: ImageAssignment[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  draggedImageId: string | null;
  dragOverDressId: string | null;
  onDragOver: (e: React.DragEvent, dressId: string) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, dressId: string) => void;
}

const DressesPanel: React.FC<DressesPanelProps> = ({
  availableDresses,
  assignments,
  searchTerm,
  setSearchTerm,
  draggedImageId,
  dragOverDressId,
  onDragOver,
  onDragLeave,
  onDrop
}) => {
  // Filter dresses based on search term
  const filteredDresses = useMemo(() => {
    return availableDresses.filter(dress => {
      if (searchTerm === '') return true;
      
      const searchLower = searchTerm.toLowerCase();
      return dress.dress_number.toLowerCase().includes(searchLower) ||
        dress.color.toLowerCase().includes(searchLower) ||
        (dress.color_2_optional && dress.color_2_optional.toLowerCase().includes(searchLower)) ||
        (dress.dress_owner && dress.dress_owner.toLowerCase().includes(searchLower));
    });
  }, [availableDresses, searchTerm]);

  // Count assigned images per dress
  const getAssignedImageCount = (dressId: string) => {
    return assignments.filter(a => a.dressId === dressId).length;
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-base">
          <div className="flex items-center gap-2">
            <Shirt className="h-4 w-4" />
            Available Dresses ({filteredDresses.length})
          </div>
        </CardTitle>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2 top-2 h-3 w-3 text-gray-500" />
          <Input
            placeholder="Search dress #, color, or owner..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-7 h-8 text-sm"
          />
        </div>
      </CardHeader>
      
      <CardContent className="p-2">
        <ScrollArea className="h-[500px]">
          <div className="space-y-1">
            {filteredDresses.map((dress) => {
              const assignedImageCount = getAssignedImageCount(dress.id);
              const isDragOver = dragOverDressId === dress.id;
              
              return (
                <DressCard
                  key={dress.id}
                  dress={dress}
                  assignedImageCount={assignedImageCount}
                  isDropTarget={isDragOver}
                  onDragOver={(e) => onDragOver(e, dress.id)}
                  onDragLeave={onDragLeave}
                  onDrop={(e) => onDrop(e, dress.id)}
                />
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default DressesPanel;
