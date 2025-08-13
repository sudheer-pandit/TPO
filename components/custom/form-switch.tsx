import React from "react";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import { Input, Switch } from "@nextui-org/react";

interface FormInputProps {
  form: any;
  name: string;
  label: string;
  type? : string;
  placeholder?: string; 
  disabled?: boolean;
}

export const FormSwitch = ({
  form,
  name,
  label,
  type = "text",
  placeholder, 
  disabled = false, 
}: FormInputProps) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex items-center"> 
          <FormControl>
          <Switch id="switch" disabled={disabled} className="" size="sm" {...field} />
          </FormControl>
          <FormLabel htmlFor="switch">{label}</FormLabel>

          <FormMessage/>
        </FormItem>
      )}
    />
  );
};
