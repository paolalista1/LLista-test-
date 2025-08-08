
import React, { useState } from 'react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UseFormReturn } from 'react-hook-form';

type DressForForm = {
  id: string;
  name: string;
  size: string | null;
  description: string | null;
};

interface DressSelectionProps {
  form: UseFormReturn<any>;
  dresses: DressForForm[] | undefined;
}

const DressSelection: React.FC<DressSelectionProps> = ({ form, dresses }) => {
  const [isDressComboboxOpen, setIsDressComboboxOpen] = useState(false);

  const getDressDisplayName = (dress: DressForForm) => {
    const baseName = dress.description ? `${dress.name} - ${dress.description}` : dress.name;
    return dress.size ? `${baseName} (${dress.size})` : baseName;
  };

  return (
    <FormField
      control={form.control}
      name="dress_id"
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>Dress</FormLabel>
          <Popover open={isDressComboboxOpen} onOpenChange={setIsDressComboboxOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("w-full justify-between", !field.value && "text-muted-foreground")}
                >
                  {field.value
                    ? getDressDisplayName(dresses?.find(dress => dress.id === field.value)!)
                    : "Select a dress"}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
              <Command>
                <CommandInput placeholder="Search dress..." />
                <CommandList>
                  <CommandEmpty>No dress found.</CommandEmpty>
                  <CommandGroup>
                    {dresses?.map((dress) => (
                      <CommandItem
                        key={dress.id}
                        value={getDressDisplayName(dress)}
                        onSelect={() => {
                          form.setValue("dress_id", dress.id);
                          setIsDressComboboxOpen(false);
                        }}
                      >
                        <Check
                          className={cn("mr-2 h-4 w-4", dress.id === field.value ? "opacity-100" : "opacity-0")}
                        />
                        {getDressDisplayName(dress)}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default DressSelection;
