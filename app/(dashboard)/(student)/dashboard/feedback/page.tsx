"use client";
import React from "react";
import { Form } from "@/components/ui/form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormInput } from "@/components/custom/form-input";
import LoaderButton from "@/components/custom/loader-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FormTextArea } from "@/components/custom/form-textarea";
import { Separator } from "@/components/ui/separator";
import { FormSelect } from "@/components/custom/form-select";
import { useMutation } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import { toast } from "sonner";

const formSchema = z.object({
  feedbackType: z.string().min(1, { message: "Feedback type is required" }),
  subject: z.string().min(1, { message: "Subject is required" }),
  message: z.string().min(1, { message: "Message is required" }),
});

type FormState = z.infer<typeof formSchema>;
const FeedBackPage = () => {
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: "",
      feedbackType: "",
      message: "",
    },
  });

  const options = [
    {
      label: "Suggestion",
      value: "Suggestion",
    },
    {
      label: "Bug Report",
      value: "Bug Report",
    },
  ];
  const feedback = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("POST", "/student/feedback", values),
    onSuccess: () => {
      form.reset();
      toast.success("Feedback submitted!");
    },
    onError: (err) => {
      form.setError("message", err);
    },
  });

  const onSubmit = (data: FormState) => {
    feedback.mutate(data);
  };
  return (
    <Card className="max-w-lg w-full mx-auto my-5">
      <CardHeader className="text-center">
        <CardTitle>We Value Your Feedback</CardTitle>
        <CardDescription>
          Let us know how we&apos;re doing! Your insights help us improve and
          provide better services for you.
        </CardDescription>
      </CardHeader>
      <Separator className="w-11/12 mx-auto" />
      <CardContent className="mt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormSelect
              options={options}
              form={form}
              label="Feedback Type*"
              name="feedbackType"
            />
            <FormInput form={form} name="subject" label="Subject*" />
            <FormTextArea form={form} name="message" label="Message*" />

            <LoaderButton isSubmitting={feedback.isPending} className="w-full">
              Submit
            </LoaderButton>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default FeedBackPage;
