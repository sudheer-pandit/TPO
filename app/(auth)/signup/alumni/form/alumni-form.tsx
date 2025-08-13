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
import {
  generateCurrentSessions,
  generateSessions,
} from "@/lib/generateSession";
import { FormComboBox } from "@/components/custom/form-combo-box";
import { FormAutoComplete } from "@/components/custom/form-auto-complete";
import { FormCheckBox } from "@/components/custom/form-checkbox";
import { organisationOptions } from "@/data/organisation-options";

const formSchema = z
  .object({
    organisation: z.string({
      required_error: "Please Enter organisation name",
    }).optional(),
    organisationType: z.string({
      required_error: "Please Select organisation type",
    }).optional(),

    designation: z.string({
      required_error: "Please enter your job profile",
    }).optional(),
    regNo: z.string({
      required_error: "Please enter your Registration Number",
    }),
    branch: z.string({
      required_error: "Please select your branch",
    }),
    session: z.string({
      required_error: "Please select your session",
    }),
    working: z.boolean().optional(),
  })
  .refine(
    (data) => {
      if (
        data.working &&
        (data.organisation !== undefined ||
          data.designation !== undefined || data.organisationType !==undefined) 
      )
        return false;

      return true;
    },
    {
      message: "All fields are required",
      path: ["organisationType"], // Path of the field to show the error
    }
  );
type FormState = z.infer<typeof formSchema>;

const AlumniForm = () => {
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
      apiConnector("POST", "/auth/alumni/signup", {
        ...value,
        accountType: "Alumni",
      }),
    onSuccess: () => {
      router.replace("/verifyemail");
    },
    onError: (err) => {
      // form.setError("hrEmail", err);
    },
  });
  const onSubmit = (values: FormState) => {
    const value = {
      ...data,
      ...values,
    };
    mutate(value);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormInput form={form} name="regNo" label="Registration Number" />
        <FormComboBox
          options={generateSessions()}
          form={form}
          name="session"
          label="session"
        />
        <FormSelect
          options={branch}
          form={form}
          name="branch"
          label="Select Branch"
        />
        <FormCheckBox
          form={form}
          name="working"
          label="Are you working professional ?"
        />
        {form.watch("working") && (
          <>
            <FormInput form={form} name="organisation" label="Organisation" />
            <FormInput
              form={form}
              name="designation"
              label=" Your Designation"
            />
            <FormSelect form={form}
            options={organisationOptions}
            name="organisationType"
            label="Select Organistion Type"/>
 
          </>
        )}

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

export default AlumniForm;
