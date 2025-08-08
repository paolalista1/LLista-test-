
import React, { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Dress {
  id: string;
  name: string;
  price: number;
  owner_name: string;
  color?: string | null;
  length?: string | null;
  type?: string | null;
}

interface DressSelectionDropdownProps {
  dresses: Dress[];
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

const DressSelectionDropdown: React.FC<DressSelectionDropdownProps> = ({
  dresses,
  value,
  onValueChange,
  disabled = false
}) => {
  const [open, setOpen] = useState(false);

  const selectedDress = dresses.find(dress => dress.id === value);

  const getDressDisplayName = (dress: Dress) => {
    const details = [];
    if (dress.color) details.push(dress.color);
    if (dress.length) details.push(dress.length);
    if (dress.type) details.push(dress.type);
    
    const additionalInfo = details.length > 0 ? ` (${details.join(', ')})` : '';
    return `${dress.name}${additionalInfo}`;
  };

  return (
    <div className="space-y-2">
      <Label>Dress *</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn("w-full justify-between", !value && "text-muted-foreground")}
            disabled={disabled}
          >
            {selectedDress ? getDressDisplayName(selectedDress) : "Select a dress"}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
          <Command>
            <CommandInput placeholder="Search by dress number..." />
            <CommandList>
              <CommandEmpty>No dress found.</CommandEmpty>
              <CommandGroup>
                {dresses.map((dress) => (
                  <CommandItem
                    key={dress.id}
                    value={dress.name}
                    onSelect={() => {
                      onValueChange(dress.id);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn("mr-2 h-4 w-4", dress.id === value ? "opacity-100" : "opacity-0")}
                    />
                    {getDressDisplayName(dress)}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default DressSelectionDropdown;
