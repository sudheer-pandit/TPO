import React, { useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { useSheet } from "@/hooks/use-sheet";
import * as z from "zod";
import { useForm } from "react-hook-form";
import LoaderButton from "../custom/loader-button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import { FormInput } from "../custom/form-input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { FormAutoComplete } from "../custom/form-auto-complete";
import { FormComboBox } from "../custom/form-combo-box";
import { jobType } from "@/data/jobtype-options";
import FormMultiSelect from "../custom/form-multi-select";
import { ScrollAreaHidden } from "../ui/scroll-area-hidden";
import { FormCheckBox } from "../custom/form-checkbox";
import { FormSelectShad } from "../custom/form-select-shad";
import { generateCurrentSessions } from "@/lib/generateSession";
import { Radio, RadioGroup } from "@nextui-org/react";
import { FormCalender } from "../custom/form-calendar";
import { FormDatePicker } from "../custom/form-date-picker";

const formSchema = z.object({
  company: z.string({
    required_error: "Please enter the company name",
  }),
  title: z.string({
    required_error: "Please enter the job title",
  }),
  description: z.string({
    required_error: "Please enter the job description",
  }),
  // location: z.string({
  //   required_error: "Please enter the job location",
  // }),
  package: z.string({
    required_error: "Please enter the annual package",
  }),
  branch: z
    .object({
      label: z.string(),
      value: z.string(),
    })
    .array()
    .nonempty({
      message: "Please select atleast one branch",
    }),
  role: z.string({
    required_error: "Please enter the job role",
  }),
  placementDrive: z.string({
    required_error: "Please select one option",
  }),
  applyLink: z.string().optional(),
  marks10th: z.string().optional(),
  marks12th: z.string().optional(),
  currCGPA: z.string().optional(),
  backlog: z.string().optional(),
  lastDate: z.date().optional(),
  session: z.string({
    required_error: "Please select session",
  }),
});

type FormState = z.infer<typeof formSchema>;

const JobSheet = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen = isOpen && (type === "postJob" || type === "editJob");

  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>
            {type === "editJob" ? "Edit Job Post" : "Post Job"}
          </SheetTitle>
        </SheetHeader>
        <ScrollAreaHidden className="h-[calc(100vh_-_120px)]">
          <JobForm />
        </ScrollAreaHidden>
      </SheetContent>
    </Sheet>
  );
};

export default JobSheet;

const JobForm = () => {
  const { type, data, onClose } = useSheet();
  const { job } = data;
  const dept = job?.branch?.map((item: any) => ({
    label: item.departmentName,
    value: item._id,
  }));
  const formatDate = job?.lastDate && new Date(job?.lastDate);  
  const value = {
    ...job,
    company: job?.company?._id,
    branch: dept,
    lastDate: formatDate,
    currCGPA : job?.currCGPA?.toString(),
    marks10th : job?.marks10th?.toString(),
    marks12th : job?.marks12th?.toString(),
    backlog : job?.backlog?.toString(),
    placementDrive : job?.placementDrive?.toString(),
  };
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    values: value,
  });
  const {
    isLoading,
    error,
    data: companyOption,
  } = useQuery({
    queryKey: ["company"],
    queryFn: () => apiConnector("GET", "/tpo/getAllCompany"),
  });
  const { data: department } = useQuery({
    queryKey: ["department"],
    queryFn: () => apiConnector("GET", "/getAllDepartment"),
  });
  const recruiter = companyOption?.map((item: any) => ({
    label: item.companyName,
    value: item._id,
  }));

  const branchOption = department?.map((item: any) => ({
    label: item.departmentName,
    value: item._id,
  }));
  const queryClient = useQueryClient();
  const createJob = useMutation({
    mutationFn: (values: any) => apiConnector("POST", "/job/createJob", values),
    onSuccess: () => {
      onClose();
      queryClient.invalidateQueries({ queryKey: ["job"] });
    },
  });
  const editJob = useMutation({
    mutationFn: (values: any) =>
      apiConnector("PUT", "/job/updateJob", { ...values, jobId: job._id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job"] });
      onClose();
    },
  });

  const onSubmit = (values: FormState) => {
    const newBranch = values?.branch?.map((item) => item.value);
    const data = { ...values, branch: newBranch };
    if (type === "postJob") {
      createJob.mutate(data);
    }
    if (type === "editJob") {
      editJob.mutate(data);
    }
  };
  const isSubmitting = form.formState.isSubmitting;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormComboBox
          form={form}
          options={recruiter}
          name="company"
          label="Company"
        />
        <FormInput form={form} name="title" label="Job Title" />
        <FormInput form={form} name="description" label="Job Description" />
        {/* <FormInput form={form} name="location" label="Job Location" /> */}
        <FormInput form={form} name="package" label="Package" />
        <FormMultiSelect
          form={form}
          options={branchOption}
          name="branch"
          label="Branch"
        />
        <FormComboBox
          form={form}
          name="session"
          label="Session"
          options={generateCurrentSessions()}
        />
        <FormComboBox
          form={form}
          options={jobType}
          name="role"
          label="Job Role"
        />

        <JobType form={form} name="placementDrive" />

        {form.watch("placementDrive") === "true" && (
          <>
            <div className="border rounded-lg p-2">
              <p>Eligibility Creteria</p>
              <FormInput form={form} name="marks10th" label="10th Marks" />
              <FormInput form={form} name="marks12th" label="12th Marks" />
              <FormInput form={form} name="currCGPA" label="Current CGPA" />
              <FormInput
                form={form}
                name="backlog"
                label="No. of Active Backlog allowed"
              />
            </div>
            <FormDatePicker
              form={form}
              name="lastDate"
              label="Pick Last Date for Apply"
            />
          </>
        )} 
        {form.watch("placementDrive") === "false" && (
          <>
            <FormInput form={form} name="applyLink" label="Apply link" />
          </>
        )}

        <SheetFooter>
          <LoaderButton isSubmitting={isSubmitting} className="w-full">
            {type === "editJob" ? "Save" : "Create"}
          </LoaderButton>
        </SheetFooter>
      </form>
    </Form>
  );
};

const JobType = ({ form, name, label }: any) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="">
          <FormLabel />

          <FormControl>
            <RadioGroup
              label=""
              className="w-full"
              value={field.value}
              onValueChange={field.onChange}
            >
              <div className="flex items-center justify-between">
                <Radio value={"false"}>External Link</Radio>

                <Radio value={"true"}>Placement Drive</Radio>
              </div>
            </RadioGroup>
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
};
