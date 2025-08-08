
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Upload, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

interface HistoricalEntry {
  amount: string;
  date: string;
  description: string;
}

interface HistoricalProfitImportProps {
  onUpdate: () => void;
}

const HistoricalProfitImport = ({ onUpdate }: HistoricalProfitImportProps) => {
  const [pEntries, setPEntries] = useState<HistoricalEntry[]>([{ amount: '', date: '', description: 'Historical profit' }]);
  const [beanEntries, setBeanEntries] = useState<HistoricalEntry[]>([{ amount: '', date: '', description: 'Historical profit' }]);
  const [pBulkAmounts, setPBulkAmounts] = useState('');
  const [beanBulkAmounts, setBeanBulkAmounts] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const queryClient = useQueryClient();

  const addEntry = (founder: 'P' | 'Bean') => {
    const newEntry = { amount: '', date: '', description: 'Historical profit' };
    if (founder === 'P') {
      setPEntries([...pEntries, newEntry]);
    } else {
      setBeanEntries([...beanEntries, newEntry]);
    }
  };

  const updateEntry = (founder: 'P' | 'Bean', index: number, field: keyof HistoricalEntry, value: string) => {
    if (founder === 'P') {
      const updated = [...pEntries];
      updated[index][field] = value;
      setPEntries(updated);
    } else {
      const updated = [...beanEntries];
      updated[index][field] = value;
      setBeanEntries(updated);
    }
  };

  const removeEntry = (founder: 'P' | 'Bean', index: number) => {
    if (founder === 'P') {
      setPEntries(pEntries.filter((_, i) => i !== index));
    } else {
      setBeanEntries(beanEntries.filter((_, i) => i !== index));
    }
  };

  const parseBulkAmounts = (bulkText: string) => {
    return bulkText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && !isNaN(parseFloat(line)))
      .map(amount => parseFloat(amount));
  };

  const importProfits = async () => {
    setIsImporting(true);
    try {
      const allEntries = [];

      // Process individual entries (with or without dates)
      const pIndividualEntries = pEntries
        .filter(e => e.amount)
        .map(e => ({
          founder_name: 'P',
          profit_amount: parseFloat(e.amount),
          profit_date: e.date || new Date().toISOString().split('T')[0], // Use today if no date
          rental_id: null
        }));

      const beanIndividualEntries = beanEntries
        .filter(e => e.amount)
        .map(e => ({
          founder_name: 'Bean',
          profit_amount: parseFloat(e.amount),
          profit_date: e.date || new Date().toISOString().split('T')[0], // Use today if no date
          rental_id: null
        }));

      allEntries.push(...pIndividualEntries, ...beanIndividualEntries);

      // Process bulk amounts
      const pBulkParsed = parseBulkAmounts(pBulkAmounts);
      const beanBulkParsed = parseBulkAmounts(beanBulkAmounts);

      const pBulkEntries = pBulkParsed.map(amount => ({
        founder_name: 'P',
        profit_amount: amount,
        profit_date: new Date().toISOString().split('T')[0], // Use today for bulk entries
        rental_id: null
      }));

      const beanBulkEntries = beanBulkParsed.map(amount => ({
        founder_name: 'Bean',
        profit_amount: amount,
        profit_date: new Date().toISOString().split('T')[0], // Use today for bulk entries
        rental_id: null
      }));

      allEntries.push(...pBulkEntries, ...beanBulkEntries);

      if (allEntries.length === 0) {
        toast.error('Please add at least one profit entry');
        return;
      }

      const { error } = await supabase
        .from('founder_profits')
        .insert(allEntries);

      if (error) throw error;

      toast.success(`Successfully imported ${allEntries.length} profit entries`);
      setPEntries([{ amount: '', date: '', description: 'Historical profit' }]);
      setBeanEntries([{ amount: '', date: '', description: 'Historical profit' }]);
      setPBulkAmounts('');
      setBeanBulkAmounts('');
      queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
      onUpdate();
    } catch (error) {
      console.error('Error importing profits:', error);
      toast.error('Failed to import profit entries');
    } finally {
      setIsImporting(false);
    }
  };

  const BulkImportSection = ({ founder, value, onChange }: {
    founder: 'P' | 'Bean';
    value: string;
    onChange: (value: string) => void;
  }) => (
    <div className="space-y-3">
      <h4 className="font-medium">{founder === 'P' ? 'P\'s' : 'Bean\'s'} Bulk Import</h4>
      <div>
        <Label className="text-xs">Paste amounts (one per line)</Label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-32 p-2 text-xs border rounded resize-none"
          placeholder="2.5&#10;4.35&#10;21.875"
        />
        <p className="text-xs text-gray-500 mt-1">
          Paste your profit amounts, one per line. Dates will be set to today.
        </p>
      </div>
    </div>
  );

  const EntrySection = ({ founder, entries, updateEntry, addEntry, removeEntry }: {
    founder: 'P' | 'Bean';
    entries: HistoricalEntry[];
    updateEntry: (index: number, field: keyof HistoricalEntry, value: string) => void;
    addEntry: () => void;
    removeEntry: (index: number) => void;
  }) => (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h4 className="font-medium">{founder === 'P' ? 'P\'s' : 'Bean\'s'} Individual Entries</h4>
        <Button size="sm" variant="outline" onClick={addEntry}>
          <Plus className="h-3 w-3 mr-1" />
          Add Entry
        </Button>
      </div>
      
      {entries.map((entry, index) => (
        <div key={index} className="grid grid-cols-3 gap-2 p-3 border rounded">
          <div>
            <Label className="text-xs">Amount ($)</Label>
            <Input
              type="number"
              step="0.01"
              value={entry.amount}
              onChange={(e) => updateEntry(index, 'amount', e.target.value)}
              className="text-xs"
              placeholder="0.00"
            />
          </div>
          <div>
            <Label className="text-xs">Date (optional)</Label>
            <Input
              type="date"
              value={entry.date}
              onChange={(e) => updateEntry(index, 'date', e.target.value)}
              className="text-xs"
            />
          </div>
          <div className="flex items-end">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => removeEntry(index)}
              className="text-red-500 hover:text-red-700 h-8"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Import Historical Profit Data
        </CardTitle>
        <p className="text-sm text-gray-600">
          Add your previous profit data for P and Bean. You can add individual entries or paste bulk amounts.
        </p>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <BulkImportSection
            founder="P"
            value={pBulkAmounts}
            onChange={setPBulkAmounts}
          />
          
          <BulkImportSection
            founder="Bean"
            value={beanBulkAmounts}
            onChange={setBeanBulkAmounts}
          />
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium mb-4">Or Add Individual Entries</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <EntrySection
              founder="P"
              entries={pEntries}
              updateEntry={(index, field, value) => updateEntry('P', index, field, value)}
              addEntry={() => addEntry('P')}
              removeEntry={(index) => removeEntry('P', index)}
            />
            
            <EntrySection
              founder="Bean"
              entries={beanEntries}
              updateEntry={(index, field, value) => updateEntry('Bean', index, field, value)}
              addEntry={() => addEntry('Bean')}
              removeEntry={(index) => removeEntry('Bean', index)}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button 
            onClick={importProfits} 
            disabled={isImporting}
            className="bg-green-600 hover:bg-green-700"
          >
            <Upload className="h-4 w-4 mr-2" />
            {isImporting ? 'Importing...' : 'Import All Profit Data'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default HistoricalProfitImport;
