import React from "react";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import { Input } from "@nextui-org/react";

interface FormInputProps {
  form: any;
  name: string;
  label: string;
  type?: string;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
}

export const FormInput = ({
  form,
  name,
  label,
  type = "text",
  placeholder,
  description,
  disabled = false,
}: FormInputProps) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel />
          <FormControl>
            <Input
              disabled={disabled}
              type={type}
              autoComplete="newPassword"
              className=""
              placeholder={placeholder}
              variant="underlined"
              size="sm"
              {...field}
              label={label}
            />
          </FormControl>
          <FormDescription>{description}</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
