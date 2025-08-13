import React from "react";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import { Input, Textarea } from "@nextui-org/react";

interface FormInputProps {
  form: any;
  name: string;
  label: string;
  type?: string;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
  variant?: "flat"| "underlined";
}

export const FormTextArea = ({
  form,
  name,
  label,
  type = "text",
  variant = "flat",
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
            {/* <Input disabled={disabled} type={type} autoComplete="newPassword" className="" placeholder={placeholder} variant="underlined" size="sm" {...field} label={label} /> */}
            <Textarea
              disabled={disabled}
              label={label}
              {...field}
              minRows={5}
                // labelPlacement="outside"
              variant={variant}
            />
          </FormControl>
          <FormDescription>{description}</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
