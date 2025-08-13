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
import { Eye, EyeOff } from "lucide-react";

interface FormInputProps {
  form: any;
  name: string;
  label: string;
  placeholder?: string;
}

export const PasswordInput = ({
  form,
  name,
  label,
  placeholder,
}: FormInputProps) => {
  const [isVisible, setIsVisible] = React.useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="relative">
          <FormLabel />
          <FormControl>
            <Input
              label={label}
              variant="underlined"
              autoComplete="new-password"
              size="sm"
              endContent={
                <button
                  className="focus:outline-none"
                  type="button"
                  onClick={toggleVisibility}
                >
                  {isVisible ? (
                    <EyeOff className="text-2xl text-default-400 pointer-events-none" />
                  ) : (
                    <Eye className="text-2xl text-default-400 pointer-events-none" />
                  )}
                </button>
              }
              {...field}
              type={isVisible ? "text" : "password"} 
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
