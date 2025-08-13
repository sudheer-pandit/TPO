import { Autocomplete, AutocompleteItem } from "@nextui-org/react";
import React, { useEffect, useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";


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
};

export const FormAutoComplete = ({
  form,
  name,
  label,
  options,
}: FormAutoCompleteProps) => { 
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {/* <FormLabel>{label}</FormLabel> */}
          <Autocomplete onSelectionChange={(value) => form.setValue(name,value)} label={label}>
            {options?.map((option) => (
              <AutocompleteItem key={option.value} value={option.value}>
                {option.label}
              </AutocompleteItem>
            ))}
          </Autocomplete>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
