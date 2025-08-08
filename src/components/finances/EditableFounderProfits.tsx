
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useQueryClient } from '@tanstack/react-query';
import AddProfitForm from './AddProfitForm';
import EditProfitForm from './EditProfitForm';
import ProfitEntryDisplay from './ProfitEntryDisplay';

interface EditableFounderProfitsProps {
  founderName: string;
  founderProfits: any[];
  onUpdate: () => void;
}

const EditableFounderProfits = ({ founderName, founderProfits, onUpdate }: EditableFounderProfitsProps) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newProfit, setNewProfit] = useState({
    amount: '',
    date: '',
    description: ''
  });
  const [editingProfit, setEditingProfit] = useState({
    amount: '',
    date: '',
    description: ''
  });
  const queryClient = useQueryClient();

  const handleAddProfit = async () => {
    if (!newProfit.amount || !newProfit.date) {
      console.error('Amount and date are required');
      return;
    }

    try {
      console.log('Adding profit for founder:', founderName);
      console.log('Profit data:', {
        founder_name: founderName,
        profit_amount: parseFloat(newProfit.amount),
        profit_date: newProfit.date,
        rental_id: null
      });

      const { data, error } = await supabase
        .from('founder_profits')
        .insert({
          founder_name: founderName,
          profit_amount: parseFloat(newProfit.amount),
          profit_date: newProfit.date,
          rental_id: null // Manual entries don't have rental_id
        })
        .select();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log('Successfully added profit:', data);
      setNewProfit({ amount: '', date: '', description: '' });
      setIsAddingNew(false);
      queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
      onUpdate();
    } catch (error) {
      console.error('Error adding profit:', error);
    }
  };

  const handleEditProfit = async (profitId: string) => {
    if (!editingProfit.amount || !editingProfit.date) {
      console.error('Amount and date are required');
      return;
    }

    try {
      const { error } = await supabase
        .from('founder_profits')
        .update({
          profit_amount: parseFloat(editingProfit.amount),
          profit_date: editingProfit.date
        })
        .eq('id', profitId);

      if (error) throw error;

      setEditingId(null);
      setEditingProfit({ amount: '', date: '', description: '' });
      queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
      onUpdate();
    } catch (error) {
      console.error('Error updating profit:', error);
    }
  };

  const handleDeleteProfit = async (profitId: string) => {
    try {
      const { error } = await supabase
        .from('founder_profits')
        .delete()
        .eq('id', profitId);

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
      onUpdate();
    } catch (error) {
      console.error('Error deleting profit:', error);
    }
  };

  const startEditing = (profit: any) => {
    setEditingId(profit.id);
    setEditingProfit({
      amount: profit.profit_amount.toString(),
      date: profit.profit_date,
      description: ''
    });
  };

  const cancelAddProfit = () => {
    setIsAddingNew(false);
    setNewProfit({ amount: '', date: '', description: '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h5 className="text-sm font-medium">Manual Profit Entries</h5>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIsAddingNew(true)}
          className="text-xs"
        >
          <Plus className="h-3 w-3 mr-1" />
          Add Entry
        </Button>
      </div>

      {isAddingNew && (
        <AddProfitForm
          founderName={founderName}
          newProfit={newProfit}
          setNewProfit={setNewProfit}
          onAddProfit={handleAddProfit}
          onCancel={cancelAddProfit}
        />
      )}

      {/* Display all profit entries */}
      {founderProfits.map((profit) => (
        <div key={profit.id} className="border rounded p-3 bg-gray-50">
          {editingId === profit.id ? (
            <EditProfitForm
              editingProfit={editingProfit}
              setEditingProfit={setEditingProfit}
              onSave={() => handleEditProfit(profit.id)}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <ProfitEntryDisplay
              profit={profit}
              onEdit={() => startEditing(profit)}
              onDelete={() => handleDeleteProfit(profit.id)}
            />
          )}
        </div>
      ))}

      {founderProfits.length === 0 && (
        <div className="text-center text-gray-500 text-sm py-4">
          No profit entries yet
        </div>
      )}
    </div>
  );
};

export default EditableFounderProfits;
