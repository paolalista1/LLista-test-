
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Users, MessageSquare, Calendar } from 'lucide-react';
import AvailabilityRequestForm from './AvailabilityRequestForm';
import OwnerRequestManager from './OwnerRequestManager';

const OwnerCoordination: React.FC = () => {
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);

  const handleRequestSuccess = () => {
    setIsRequestDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Owner Coordination
          </CardTitle>
          <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <MessageSquare className="mr-2 h-4 w-4" />
                Check Availability
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Request Dress Availability</DialogTitle>
              </DialogHeader>
              <AvailabilityRequestForm onSuccess={handleRequestSuccess} />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <OwnerRequestManager />
      </CardContent>
    </Card>
  );
};

export default OwnerCoordination;
