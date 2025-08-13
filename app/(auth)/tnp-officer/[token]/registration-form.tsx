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
import { Contact } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";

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
    department: z.string({
      required_error: "Please enter email address",
    }),
    password: z
      .string({
        required_error: "Please enter password",
      })
      .min(8, {
        message: "Minimum 8 characters required",
      }),
    confirmPassword: z
      .string({
        required_error: "Please enter confirm password",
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

const RegisterForm = ({
  email,
  department,
}: {
  email: string;
  department: string;
}) => {
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: email,
      department: department,
    },
  });

  const { token } = useParams();
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: (value: FormState) =>
      apiConnector("POST", "/tnpOfficer/tnpOfficerRegister", { ...value, token }),
    onSuccess: () => {
      router.replace("/login");
    },
    onError: (err: any) => {
      form.setError("confirmPassword", err);
    },
  });

  const onSubmit = (values: FormState) => {
    mutate(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormInput form={form} name="name" label="Full Name" />

        <FormInput form={form} name="contactNo" label="Contact Number" />
        <FormInput form={form} name="email" disabled={true} label="Email" />
        <FormInput
          form={form}
          name="department"
          disabled={true}
          label="Department"
        />
        <PasswordInput form={form} name="password" label="Password" />
        <PasswordInput
          form={form}
          name="confirmPassword"
          label="Confirm Password"
        />
        {/* </div> */}

        <div className="flex justify-end w-full mt-6">
          <Button>Register</Button>
        </div>
      </form>
    </Form>
  );
};

export default RegisterForm;
