import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import LoaderButton from "@/components/custom/loader-button";
import { FormInput } from "@/components/custom/form-input";
import { Form } from "@/components/ui/form";
import { FormSelect } from "@/components/custom/form-select";
import { apiConnector } from "@/lib/apiConnector";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Department } from "@/types/department";
import { Button } from "@/components/ui/button";
import { useRegistration } from "@/hooks/use-registration";
import { useRouter } from "next/navigation";
import { generateCurrentSessions } from "@/lib/generateSession";

const formSchema = z.object({
  marks10th: z.string({
    required_error: "Please enter your 10th Marks",
  }),
  marks12th: z.string({
    required_error: "Please enter your 12th Marks",
  }),
  currCGPA: z.string({
    required_error: "Please enter your Current CGPA",
  }),
  regNo: z.string({
    required_error: "Please enter your Registration Number",
  }),
  degree: z.string({
    required_error: "Please select your degree",
  }),
  branch: z.string({
    required_error: "Please select your branch",
  }),
  session: z.string({
    required_error: "Please select your session",
  }),
  backlog: z.string({
    required_error: "Please enter no of backlog",
  }),
  resumeLink: z.string({
    required_error: "Please enter the Resume Link",
  }).optional(),
});
type FormState = z.infer<typeof formSchema>;

const EducationInformationForm = () => {
  const { data, setData } = useRegistration();
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
  });

  const { error, data: department } = useQuery({
    queryKey: ["department"],
    queryFn: () => apiConnector("GET", "/getAllDepartment"),
  });
  const branch = department?.map((item: Department) => ({
    label: `${item.departmentCode} - ${item.departmentName}`,
    value: item._id,
  }));
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: (value: any) =>
      apiConnector("POST", "/auth/signup", {
        ...value,
        accountType: "Student",
      }),
    onSuccess: () => {
      router.replace("/verifyemail");
    },
    onError: (err) => {
      form.setError("resumeLink", err);
    },
  });
  const onSubmit = (values: FormState) => {
    const value = {
      ...data,
      ...values,
    };
    mutate(value);
  };

  const options = [
    {
      label: "B.Tech",
      value: "B.Tech",
    },
    {
      label: "M.Tech",
      value: "M.Tech",
    },
  ];
  const noOfBacklog = [
    { label: "0", value: "0" },
    { label: "1", value: "1" },
    { label: "2", value: "2" },
    { label: "3", value: "3" },
    { label: "4", value: "4" },
    { label: "5", value: "5" },
    { label: "6", value: "6" },
    { label: "7", value: "7" }
  ]

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
          <FormInput type="number" form={form} name="marks10th" label="10th Percentage/CGPA" />
          <FormInput type="number" form={form} name="marks12th" label="12th Percentage/CGPA*" />
        </div>
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
          <FormInput form={form} name="regNo" label="Registration No.*" />
          <FormInput type="number" form={form} name="currCGPA" label="Current CGPA*" />
        </div>
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
           <FormSelect
            options={noOfBacklog}
            form={form}
            name="backlog"
            label="No. of Active Backlog*"
          />
          <FormSelect
            options={generateCurrentSessions()}
            form={form}
            name="session"
            label="Select session*"
          />
        </div>
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-2">
          <FormSelect
            options={options}
            form={form}
            name="degree"
            label="Select degree*"
          />
          <FormSelect
            options={branch}
            form={form}
            name="branch"
            label="Select Branch*"
          />
        </div>

        <FormInput form={form} name="resumeLink" label="Resume Link" />
        <div className="flex gap-2 w-full justify-end">
          <Button
            variant="secondary"
            type="button"
            onClick={() => setData(1, data)}
          >
            Back
          </Button>
          <LoaderButton isSubmitting={isPending} className="">
            Register
          </LoaderButton>
        </div>
      </form>
    </Form>
  );
};

export default EducationInformationForm;
