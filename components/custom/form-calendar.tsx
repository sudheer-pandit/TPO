import React from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form"; 
import { DatePicker } from "@nextui-org/react";

interface CustomDatePickerProps {
  form: any;
  name: string;
  label: string;
}

export const FormCalender = ({ form, name, label }: CustomDatePickerProps) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel />
          <FormControl>
            <DatePicker
            value={field.value} onChange={field.onChange}
              label={label}
              variant="underlined"
              showMonthAndYearPickers  
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
 
