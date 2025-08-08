
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText } from 'lucide-react';

interface TabImportTabProps {
  importData: string;
  setImportData: (data: string) => void;
  onImport: () => void;
  isImporting: boolean;
}

const TabImportTab: React.FC<TabImportTabProps> = ({
  importData,
  setImportData,
  onImport,
  isImporting
}) => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="import-data">
          Tab-separated data (color, owner, price)
        </Label>
        <Textarea
          id="import-data"
          value={importData}
          onChange={(e) => setImportData(e.target.value)}
          placeholder="champagne	Bean	30
pastel green	Bean	30
green zara	P	20"
          rows={10}
          className="font-mono text-sm"
        />
      </div>

      <div className="bg-gray-50 p-3 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="h-4 w-4" />
          <span className="font-medium text-sm">Format Instructions:</span>
        </div>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• One dress per line</li>
          <li>• Separate color, owner, and price with tabs</li>
          <li>• All dresses will be set as available for rent by default</li>
          <li>• Dress numbers will be assigned automatically</li>
        </ul>
      </div>

      <Button 
        onClick={onImport} 
        disabled={isImporting || !importData.trim()} 
        className="w-full"
      >
        {isImporting ? 'Importing...' : 'Import Tab Data'}
      </Button>
    </div>
  );
};

export default TabImportTab;
