
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDresses } from '@/hooks/useDresses';

interface DressSelectorProps {
  value: string;
  onChange: (value: string) => void;
  appointmentType: string;
}

const DressSelector: React.FC<DressSelectorProps> = ({
  value,
  onChange,
  appointmentType
}) => {
  const [open, setOpen] = useState(false);
  const { data: dressesResult } = useDresses();
  
  // Extract the dresses array from the result
  const dresses = dressesResult?.data || [];

  const getDressDisplayName = (dress: any) => {
    const details = [];
    if (dress.color) details.push(dress.color);
    if (dress.length) details.push(dress.length);
    if (dress.type) details.push(dress.type);
    
    const additionalInfo = details.length > 0 ? ` (${details.join(', ')})` : '';
    return `#${dress.dress_number}${additionalInfo}`;
  };

  const selectedDress = dresses?.find(dress => dress.dress_number === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between h-10 border-input bg-background text-foreground",
            !value && "text-muted-foreground"
          )}
        >
          {selectedDress ? getDressDisplayName(selectedDress) : "Select Dress *"}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Search by dress number..." />
          <CommandList>
            <CommandEmpty>No dress found.</CommandEmpty>
            <CommandGroup>
              {dresses?.map((dress) => (
                <CommandItem
                  key={dress.id}
                  value={dress.dress_number}
                  onSelect={() => {
                    onChange(dress.dress_number);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn("mr-2 h-4 w-4", 
                      dress.dress_number === value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {getDressDisplayName(dress)}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default DressSelector;
