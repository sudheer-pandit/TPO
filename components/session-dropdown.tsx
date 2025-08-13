import React, { useState } from "react";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  generateCurrentSessions,
  generateSessions,
} from "@/lib/generateSession";

export const SessionDropDown = ({ onChange }: { onChange: (value:string) => void }) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string>("");
  const options = generateCurrentSessions();
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          role="combobox"
          className={cn(
            "w-full justify-between rounded-xl dark:bg-zinc-800 bg-transparent shadow-sm ",
            !value && "text-muted-foreground"
          )}
        >
          {value
            ? options?.find((option) => option.value === value)?.label
            : `Filter by session...`}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="min-w-[200px] p-0">
        <Command>
          <CommandInput placeholder={`Search session`} />
          <CommandList>
            <CommandEmpty>No session found.</CommandEmpty>
            <ScrollArea className="h-52 overflow-y-auto">
              <CommandGroup>
                {options?.map((option) => (
                  <CommandItem
                    value={option.label}
                    key={option.value}
                    onSelect={() => {
                      onChange(option?.value);
                      setValue(option.value);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        option.value === value ? "opacity-100" : "opacity-0"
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
  );
};
