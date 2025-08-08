
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { AlertTriangle } from 'lucide-react';
import { useCustomerWatchlist } from '@/hooks/useCustomerWatchlist';
import WatchlistHeader from './forms/WatchlistHeader';
import WatchlistEntry from './forms/WatchlistEntry';
import AddEntryForm from './forms/AddEntryForm';

interface CustomerWatchlistProps {
  isOpen: boolean;
  onClose: () => void;
}

const CustomerWatchlist: React.FC<CustomerWatchlistProps> = ({ isOpen, onClose }) => {
  const { entries, addEntry, removeEntry, editEntry } = useCustomerWatchlist();

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <WatchlistHeader onClose={onClose} />

        <div className="space-y-6">
          <div className="text-sm text-muted-foreground italic">
            "Keep your friends close, and your enemies...on this list."
          </div>

          <AddEntryForm onAddEntry={addEntry} />

          {/* Customer List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-5 w-5" />
                Shady Customers ({entries.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {entries.length === 0 ? (
                <p className="text-muted-foreground italic">No entries yet... suspicious!</p>
              ) : (
                <div className="space-y-3">
                  {entries.map((entry) => (
                    <WatchlistEntry
                      key={entry.id}
                      entry={entry}
                      onEdit={editEntry}
                      onRemove={removeEntry}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CustomerWatchlist;
