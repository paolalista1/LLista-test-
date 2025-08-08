
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBulkImport } from '@/hooks/useBulkImport';
import CsvImportTab from '@/components/bulk-import/CsvImportTab';
import TabImportTab from '@/components/bulk-import/TabImportTab';
import BulkImageUploadTab from '@/components/bulk-import/BulkImageUploadTab';

interface BulkDressImportProps {
  onSuccess: () => void;
}

const BulkDressImport: React.FC<BulkDressImportProps> = ({ onSuccess }) => {
  const {
    importData,
    setImportData,
    csvData,
    setCsvData,
    isImporting,
    handleCsvImport,
    handleTabImport
  } = useBulkImport({ onSuccess });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Bulk Import Dresses
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs defaultValue="images" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="images">Image Upload</TabsTrigger>
            <TabsTrigger value="csv">CSV Import</TabsTrigger>
            <TabsTrigger value="tab">Tab-Separated</TabsTrigger>
          </TabsList>
          
          <TabsContent value="images" className="space-y-4">
            <BulkImageUploadTab onSuccess={onSuccess} />
          </TabsContent>
          
          <TabsContent value="csv" className="space-y-4">
            <CsvImportTab
              csvData={csvData}
              setCsvData={setCsvData}
              onImport={handleCsvImport}
              isImporting={isImporting}
            />
          </TabsContent>

          <TabsContent value="tab" className="space-y-4">
            <TabImportTab
              importData={importData}
              setImportData={setImportData}
              onImport={handleTabImport}
              isImporting={isImporting}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default BulkDressImport;
