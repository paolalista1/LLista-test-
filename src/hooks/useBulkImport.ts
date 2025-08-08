
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import { parseCsvData, parseTabData } from '@/utils/csvParser';

interface UseBulkImportProps {
  onSuccess: () => void;
}

export const useBulkImport = ({ onSuccess }: UseBulkImportProps) => {
  const [importData, setImportData] = useState('');
  const [csvData, setCsvData] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  const importDresses = async (dresses: any[]) => {
    const { error } = await supabase
      .from('dresses')
      .insert(dresses);

    if (error) throw error;

    toast.success(`Successfully imported ${dresses.length} dresses!`);
    setImportData('');
    setCsvData('');
    onSuccess();
  };

  const handleCsvImport = async () => {
    if (!csvData.trim()) {
      toast.error('Please paste your CSV data');
      return;
    }

    setIsImporting(true);

    try {
      const dresses = parseCsvData(csvData);
      
      if (dresses.length === 0) {
        toast.error('No valid dress data found. Please check the CSV format.');
        return;
      }

      console.log('Parsed dresses:', dresses);
      await importDresses(dresses);
    } catch (error) {
      console.error('Error importing CSV:', error);
      toast.error('Failed to import CSV data');
    } finally {
      setIsImporting(false);
    }
  };

  const handleTabImport = async () => {
    if (!importData.trim()) {
      toast.error('Please paste your dress data');
      return;
    }

    setIsImporting(true);

    try {
      const dresses = parseTabData(importData);
      
      if (dresses.length === 0) {
        toast.error('No valid dress data found. Please check the format.');
        return;
      }

      await importDresses(dresses);
    } catch (error) {
      console.error('Error importing dresses:', error);
      toast.error('Failed to import dresses');
    } finally {
      setIsImporting(false);
    }
  };

  return {
    importData,
    setImportData,
    csvData,
    setCsvData,
    isImporting,
    handleCsvImport,
    handleTabImport
  };
};
