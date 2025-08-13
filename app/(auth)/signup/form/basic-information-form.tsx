"use client";
import { FormInput } from "@/components/custom/form-input";
import { Form } from "@/components/ui/form";
import React from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PasswordInput } from "@/components/custom/password-input";
import { Button } from "@/components/ui/button";
import { useRegistration } from "@/hooks/use-registration";
import { BackgroundGradient } from "@/components/custom/background-gradient";

const formSchema = z
  .object({
    name: z.string({
      required_error: "Please enter your name",
    }),
    contactNo: z.string({
      required_error: "Please enter your Contact Number",
    }),
    email: z
      .string({
        required_error: "Please enter email address",
      })
      .email({
        message: "Please enter a valid email address",
      }),
    password: z
      .string({
        required_error: "Please enter a password",
      })
      .min(8, {
        message: "Minimum 8 characters required",
      }),
    confirmPassword: z
      .string({
        required_error: "Please enter a password",
      })
      .min(8, {
        message: "Minimum 8 characters required",
      }),
  })
  .refine((data) => data?.password === data?.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // This points the error to the confirmPassword field
  });

type FormState = z.infer<typeof formSchema>;

const BasicInformationForm = () => {
  const { data, setData } = useRegistration();
  const value = {
    name: data?.name,
    password: data?.password,
    confirmPassword: data?.confirmPassword,
    email: data?.email,
    contactNo: data?.contactNo,
  };
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: FormState) => {
    const value = {
      ...data,
      name: values.name,
      email: values.email,
      password: values.password,
      confirmPassword: values.confirmPassword,
      contactNo: values.contactNo,
    };
    setData(2, value);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormInput form={form} name="name" label="Full Name*" />
        {/* <div className="grid md:grid-cols-2 gap-4 grid-cols-1"> */}

        <FormInput form={form} name="contactNo" label="Contact Number*" />
        <FormInput form={form} name="email" label="Email*" />
        {/* </div> */}
        {/* <div className="grid md:grid-cols-2 grid-cols-1 gap-4"> */}
        <PasswordInput form={form} name="password" label="Password*" />
        <PasswordInput
          form={form}
          name="confirmPassword"
          label="Confirm Password*"
        />
        {/* </div> */}

        <div className="flex justify-end w-full mt-6">
          <Button>Next</Button>
        </div>
      </form>
    </Form>
  );
};

export default BasicInformationForm;
