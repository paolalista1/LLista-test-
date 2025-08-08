
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import QuickImportSection from './QuickImportSection';
import AddDressFormFields from './add-dress/AddDressFormFields';
import { useAddDressForm } from '@/hooks/useAddDressForm';
import { submitDressForm } from '@/utils/addDressSubmission';

interface AddDressFormProps {
  onSuccess: () => void;
}

const AddDressForm: React.FC<AddDressFormProps> = ({ onSuccess }) => {
  const {
    formData,
    setFormData,
    isSubmitting,
    setIsSubmitting,
    sizeOptions,
    handleQuickImport,
    resetForm
  } = useAddDressForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitDressForm(formData, setIsSubmitting, onSuccess, resetForm);
  };

  const isFormValid = () => {
    return (
      formData.dress_owner &&
      formData.rent_price &&
      formData.dress_size &&
      formData.color &&
      formData.length &&
      formData.type &&
      formData.dress_image_url
    );
  };

  return (
    <div className="flex gap-8 h-[70vh] w-full max-w-[90vw] mx-auto">
      {/* Quick Import Sidebar - Equal width */}
      <div className="flex-1 min-w-0">
        <QuickImportSection onImport={handleQuickImport} />
      </div>

      {/* Main Form - Equal width */}
      <Card className="flex-1 min-w-0 flex flex-col">
        <CardHeader className="pb-6 flex-shrink-0">
          <CardTitle className="text-2xl">Add New Dress</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-6 pt-0 min-h-0">
          <ScrollArea className="flex-1 pr-4">
            <form onSubmit={handleSubmit} className="space-y-10">
              <AddDressFormFields 
                formData={formData}
                setFormData={setFormData}
                sizeOptions={sizeOptions}
              />
            </form>
          </ScrollArea>
          
          <div className="pt-6 border-t mt-6 flex-shrink-0">
            <Button 
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting || !isFormValid()} 
              className="w-full h-14 text-lg"
            >
              {isSubmitting ? 'Adding...' : 'Add Dress'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddDressForm;
