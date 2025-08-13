"use client";

import React from "react";
import Cookies from "js-cookie"
import { BackgroundGradient } from "@/components/custom/background-gradient";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/custom/form-input";
import { PasswordInput } from "@/components/custom/password-input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import LoaderButton from "@/components/custom/loader-button";
import { useRouter } from "next/navigation"; 
import { useProfile } from "@/hooks/use-profile";

const loginSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
  password: z.string().min(1, {
    message: "Please enter password",
  }),
});
type FormState = z.infer<typeof loginSchema>;

const LoginForm = () => { 
  const form = useForm<FormState>({
    resolver: zodResolver(loginSchema),
  });

  const router = useRouter();
  const {setUser} = useProfile()

  const {mutate,isPending} = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("POST", "/auth/login", values),
    onSuccess: (data) => {
      Cookies.set("token",data.token);
      Cookies.set("accountType",data.user.accountType);
      setUser(data.user);
      if(data?.user?.accountType === "AdminTPO"){
        router.replace("/tpo/dashboard");
      }
      else if(data?.user?.accountType === "Student"){
        router.replace("/dashboard/profile");
      }
      else if(data?.user?.accountType === "Recruiter"){
        router.replace("/recruiter/job");
      }
      else if(data?.user?.accountType === "DepartmentTPO"){
        router.replace("/department-tpo/pending-student");
      }
    },
    onError : (data) => {
      if(data){
        form.setError("password",data);
      }
    }
  });
  const onSubmit = (values: FormState) => {
     mutate(values);
  };
  return (
    <BackgroundGradient className="rounded-[22px] max-w-sm w-full sm:p-10 p-4 bg-white dark:bg-zinc-900">
      <Card className="mx-auto max-w-md shadow-lg bg-transparent">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Login with us</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormInput form={form} name="email" label="Email" />
              <PasswordInput form={form} name="password" label="Password" />
              <LoaderButton isSubmitting={isPending} className="w-full mt-5">Login</LoaderButton>
            </form>
          </Form>
        </CardContent>
        <CardFooter>
          <div className="text-center text-sm w-full text-gray-600 dark:text-gray-400">
            {"Don't have an account? "}
            <Link
              href="/signup"
              className="underline text-blue-600 dark:text-blue-400"
            >
              Sign up
            </Link>
          </div>
        </CardFooter>
      </Card>
    </BackgroundGradient>
  );
};

export default LoginForm;
