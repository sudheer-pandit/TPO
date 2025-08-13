import React from "react";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import { Checkbox, Input } from "@nextui-org/react";

interface FormInputProps {
  form: any;
  name: string;
  label: string;
  placeholder?: string;
}

export const FormCheckBox = ({
  form,
  name,
  label,
  placeholder,
}: FormInputProps) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormControl>
            <Checkbox id="checkbox"  isSelected={field.value}  className="" size="md"  {...field} />
          </FormControl>
          <FormLabel htmlFor="checkbox">{label}</FormLabel>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
