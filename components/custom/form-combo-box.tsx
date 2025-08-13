import { Autocomplete, AutocompleteItem } from "@nextui-org/react";
import React, { useEffect, useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";

interface optionsProps {
  label: string;
  value: string;
}

type FormAutoCompleteProps = {
  form: any;
  name: string;
  label: string;
  options: optionsProps[];
  placeholder?: string;
  disabled?: boolean;
};

export const FormComboBox = ({
  form,
  name,
  label,
  options,
  disabled=false,
}: FormAutoCompleteProps) => {
  const [open, setOpen] = useState(false);
  // options = [...options, { value: "other", label: "Other" }];
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {/* <FormLabel>{label}</FormLabel>  */}
          <Popover open={open} onOpenChange={setOpen}>
            <FormControl>
              <PopoverTrigger asChild>
                <Button
                  disabled={disabled}
                  variant="ghost"
                  role="combobox"
                  className={cn(
                    "w-full justify-between rounded-none rounded-t-md p-2  border-b-2",
                    !field.value && "text-muted-foreground"
                  )}
                >
                  {field.value
                    ? options?.find((option) => option.value === field.value)
                        ?.label
                    : `Select ${label}`}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
            </FormControl>
            <PopoverContent className="min-w-[200px] p-0">
              <Command>
                <CommandInput placeholder={`Search ${label}`} />
                <CommandList>
                  <CommandEmpty>No {label} found.</CommandEmpty>
                  <ScrollArea className="h-52 overflow-y-auto">
                    <CommandGroup>
                      {options?.map((option) => (
                        <CommandItem
                          value={option.label}
                          key={option.value}
                          onSelect={() => {
                            form.setValue(name, option.value);
                            setOpen(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              option.value === field.value
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          {option.label}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </ScrollArea>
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
