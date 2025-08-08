
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Wand2 } from 'lucide-react';
import { toast } from 'sonner';

interface QuickImportSectionProps {
  onImport: (data: any) => void;
}

const QuickImportSection: React.FC<QuickImportSectionProps> = ({ onImport }) => {
  const [importText, setImportText] = useState('');

  const parseImportData = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      toast.error('Please paste your data first');
      return null;
    }

    // Split by tabs (Google Sheets copy-paste format)
    const parts = trimmed.split('\t');
    
    if (parts.length < 6) {
      toast.error('Not enough data. Please make sure you copied all 6 columns from the Google Sheet');
      return null;
    }

    const [
      dress_owner,
      dress_owner_phone,
      dress_image_url,
      dress_brand,
      dress_size,
      rent_price,
      rent_or_sale = 'rent'
    ] = parts;

    // Clean and validate the data
    const cleanedData = {
      dress_owner: dress_owner?.trim() || '',
      dress_owner_phone: dress_owner_phone?.trim() || '',
      dress_image_url: dress_image_url?.trim() || '',
      dress_brand: dress_brand?.trim() || '',
      dress_size: dress_size?.trim() || '',
      rent_price: rent_price?.trim() || '',
      rent_or_sale: rent_or_sale?.toLowerCase().includes('both') ? 'both' : 
                   rent_or_sale?.toLowerCase().includes('sale') ? 'sale' : 'rent'
    };

    // Validate required fields
    if (!cleanedData.dress_owner || !cleanedData.rent_price) {
      toast.error('Missing required fields: dress owner and rent price');
      return null;
    }

    return cleanedData;
  };

  const handleQuickImport = () => {
    const parsedData = parseImportData(importText);
    if (parsedData) {
      onImport(parsedData);
      setImportText('');
      toast.success('Data imported successfully! Fill in any remaining fields and save.');
    }
  };

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Download className="h-4 w-4" />
          Quick Import from Google Sheet
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-xs text-muted-foreground">
          Copy a row from your Google Sheet (Owner | Phone | Image URL | Brand | Size | Price | Rent/Sale) and paste it below:
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="import-text" className="text-xs">Paste Row Data</Label>
          <Textarea
            id="import-text"
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Grace Hooker	2032975422	https://drive.google.com/open?id=1X4b3DCA6lk4dgBZTTFdu0b12ppdllnlV	Outcast	S	25	rent"
            rows={2}
            className="text-xs font-mono"
          />
        </div>

        <Button 
          onClick={handleQuickImport} 
          size="sm" 
          className="w-full"
          disabled={!importText.trim()}
        >
          <Wand2 className="h-3 w-3 mr-1" />
          Import Data to Form
        </Button>
      </CardContent>
    </Card>
  );
};

export default QuickImportSection;
