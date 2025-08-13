import React, { useEffect } from "react";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import { Select, SelectItem } from "@nextui-org/react";

interface FormSelectProps {
  form: any;
  name: string;
  label: string;
  options: {
    label: string;
    value: string;
  }[];
  placeholder?: string;
}

export const FormSelect = ({
  form,
  name,
  label,
  options,
  placeholder,
}: FormSelectProps) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel />
          <FormControl>
            <Select
              {...field}
              id="select"
              label={label}
              size="sm"
              className=""
              selectedKeys={[field.value]} 
              variant="underlined"
            >
              {options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
