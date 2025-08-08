
import React from 'react';
import { DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, X } from 'lucide-react';

interface WatchlistHeaderProps {
  onClose: () => void;
}

const WatchlistHeader: React.FC<WatchlistHeaderProps> = ({ onClose }) => {
  return (
    <DialogHeader className="flex flex-row items-center justify-between">
      <DialogTitle className="flex items-center gap-2">
        <AlertTriangle className="h-5 w-5 text-orange-500" />
        Bean & P's Customer Intel
      </DialogTitle>
      <Button variant="ghost" size="sm" onClick={onClose}>
        <X className="h-4 w-4" />
      </Button>
    </DialogHeader>
  );
};

export default WatchlistHeader;
