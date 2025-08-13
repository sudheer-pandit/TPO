'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import * as React from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'; 
import MultipleSelector, { Option } from '@/components/ui/multiple-selector';

interface optionsProps {
    label: string;
    value: string;
    disable?: boolean;
    /** fixed option that can't be removed. */
    fixed?: boolean;
  [key: string]: string | boolean | undefined;

  }
  
interface FormInputProps {
    form: any;
    name: string;
    label: string;
    options: optionsProps[];
    placeholder?: string; 
  }
const FormMultiSelect = ({
    form,
    name,
    label,
    options,
    placeholder,  
  }: FormInputProps) => {
  return (  
        <FormField
          control={form.control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormLabel/>
              <FormControl>
                <MultipleSelector
                  {...field}
                  options={options}
                  placeholder={`Select ${label}`}
                  emptyIndicator={
                    <p className="text-center leading-10 text-gray-600 dark:text-gray-400">
                      no results found.
                    </p>
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
  );
};
export default FormMultiSelect;
