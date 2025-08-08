
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText, Download } from 'lucide-react';
import { downloadSampleCsv } from '@/utils/csvSampleGenerator';

interface CsvImportTabProps {
  csvData: string;
  setCsvData: (data: string) => void;
  onImport: () => void;
  isImporting: boolean;
}

const CsvImportTab: React.FC<CsvImportTabProps> = ({
  csvData,
  setCsvData,
  onImport,
  isImporting
}) => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="csv-data">CSV Data</Label>
          <Button variant="outline" size="sm" onClick={downloadSampleCsv}>
            <Download className="h-4 w-4 mr-2" />
            Download Sample CSV
          </Button>
        </div>
        <Textarea
          id="csv-data"
          value={csvData}
          onChange={(e) => setCsvData(e.target.value)}
          placeholder="Paste your CSV data here..."
          rows={10}
          className="font-mono text-sm"
        />
      </div>

      <div className="bg-gray-50 p-3 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="h-4 w-4" />
          <span className="font-medium text-sm">CSV Format:</span>
        </div>
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Required columns:</strong> dress_number, dress_owner</p>
          <p><strong>All columns:</strong> dress_number, color, color_2_optional, length, type, dress_brand, dress_notes, dress_size, second_size_optional, second_size_owner, dress_owner, rent_price, sale_price, rent_or_sale, try_on_availability, rental_availability, dress_image_url</p>
          <p><strong>Example:</strong></p>
          <code className="text-xs">001,Red,Gold,maxi,dress,Designer Brand,Notes,M,,Jane,150,300,both,true,true,</code>
        </div>
      </div>

      <Button 
        onClick={onImport} 
        disabled={isImporting || !csvData.trim()} 
        className="w-full"
      >
        {isImporting ? 'Importing CSV...' : 'Import CSV Data'}
      </Button>
    </div>
  );
};

export default CsvImportTab;
