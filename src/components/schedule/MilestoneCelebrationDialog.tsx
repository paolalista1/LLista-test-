
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles, Wine, Heart } from 'lucide-react';

interface MilestoneCelebrationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  milestone: number;
}

const MilestoneCelebrationDialog: React.FC<MilestoneCelebrationDialogProps> = ({
  isOpen,
  onClose,
  milestone
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md text-center bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-pink-600 flex items-center justify-center gap-2">
            <Sparkles className="h-6 w-6" />
            YAY! {milestone} RENTALS!
            <Sparkles className="h-6 w-6" />
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="text-6xl">🎉</div>
          <p className="text-lg font-medium text-gray-700">
            We're, like, really hot and cool and smart and awesome and capable!
          </p>
          <div className="flex items-center justify-center gap-2 text-pink-600">
            <Wine className="h-5 w-5" />
            <span className="font-semibold">Let's have champagne!</span>
            <Wine className="h-5 w-5" />
          </div>
          <p className="text-md text-gray-600 font-medium">
            Should we go out tonight??
          </p>
        </div>

        <div className="flex justify-center space-x-3">
          <Button 
            onClick={onClose}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6"
          >
            <Heart className="mr-2 h-4 w-4" />
            Absolutely! 🥂
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MilestoneCelebrationDialog;
