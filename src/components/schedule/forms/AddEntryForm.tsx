
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';

interface AddEntryFormProps {
  onAddEntry: (name: string, reason: string) => void;
}

const AddEntryForm: React.FC<AddEntryFormProps> = ({ onAddEntry }) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newReason, setNewReason] = useState('');

  const handleAddEntry = () => {
    if (newName.trim() && newReason.trim()) {
      onAddEntry(newName, newReason);
      setNewName('');
      setNewReason('');
      setIsAddingNew(false);
    }
  };

  const handleCancel = () => {
    setNewName('');
    setNewReason('');
    setIsAddingNew(false);
  };

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add New Intel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAddingNew ? (
          <div className="space-y-4">
            <div>
              <Label>Customer Name</Label>
              <Input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Enter name..."
              />
            </div>
            <div>
              <Label>Reason / Notes</Label>
              <Textarea
                value={newReason}
                onChange={(e) => setNewReason(e.target.value)}
                placeholder="What's the situation?"
                rows={2}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddEntry} size="sm">Add to List</Button>
              <Button variant="outline" onClick={handleCancel} size="sm">Cancel</Button>
            </div>
          </div>
        ) : (
          <Button onClick={() => setIsAddingNew(true)} variant="outline" className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add New Customer Intel
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default AddEntryForm;
