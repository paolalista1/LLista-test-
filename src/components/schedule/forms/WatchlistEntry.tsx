
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Edit3, Trash2 } from 'lucide-react';
import { WatchlistEntry as WatchlistEntryType } from '@/hooks/useCustomerWatchlist';

interface WatchlistEntryProps {
  entry: WatchlistEntryType;
  onEdit: (id: string, name: string, reason: string) => void;
  onRemove: (id: string) => void;
}

const WatchlistEntry: React.FC<WatchlistEntryProps> = ({ entry, onEdit, onRemove }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(entry.name);
  const [editReason, setEditReason] = useState(entry.reason);

  const handleSave = () => {
    onEdit(entry.id, editName, editReason);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(entry.name);
    setEditReason(entry.reason);
    setIsEditing(false);
  };

  const startEditing = () => {
    setEditName(entry.name);
    setEditReason(entry.reason);
    setIsEditing(true);
  };

  return (
    <div className="border rounded-lg p-3 bg-red-50">
      {isEditing ? (
        <div className="space-y-2">
          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="font-medium"
          />
          <Textarea
            value={editReason}
            onChange={(e) => setEditReason(e.target.value)}
            rows={2}
          />
          <div className="flex gap-2">
            <Button onClick={handleSave} size="sm">Save</Button>
            <Button variant="outline" onClick={handleCancel} size="sm">Cancel</Button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-medium text-red-700">{entry.name}</h4>
              <p className="text-sm text-gray-600 mt-1">{entry.reason}</p>
              <p className="text-xs text-muted-foreground mt-2">Added: {entry.dateAdded}</p>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={startEditing}
                className="h-8 w-8 p-0"
              >
                <Edit3 className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemove(entry.id)}
                className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WatchlistEntry;
