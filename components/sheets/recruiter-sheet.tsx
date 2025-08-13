import React, { useEffect, useCallback } from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { useSheet } from "@/hooks/use-sheet";
import { Form } from "../ui/form";
import { FormInput } from "../custom/form-input";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import LoaderButton from "../custom/loader-button";
import { FormTextArea } from "../custom/form-textarea";

const formSchema = z.object({
  companyName: z.string({
    required_error: "Please enter the company name",
  }),
  companyDesc: z.string({
    required_error: "Please enter the description of the company",
  }),
  contactNo: z
    .string({
      required_error: "Please enter the contact number of the company",
    })
    .optional(),
  email: z
    .string({
      required_error: "Please enter the company official email address",
    })
    .optional(),
  website: z
    .string({
      required_error: "Please enter the company official website",
    })
    .optional(),
  noOfEmployees: z
    .string({
      required_error: "Please enter the no of employees",
    })
    .optional(),
});

type FormState = z.infer<typeof formSchema>;

const RecruiterSheet = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen =
    isOpen && (type === "addRecruiter" || type === "editRecruiter");

  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>
            {type === "editRecruiter" ? "Edit Recruiter" : "Add Recruiter"}
          </SheetTitle>
        </SheetHeader>
        <RecruiterForm />
      </SheetContent>
    </Sheet>
  );
};

export default RecruiterSheet;

const RecruiterForm = () => {
  const { type, data, onClose } = useSheet();
  const { recruiter } = data;
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    values: recruiter,
  });

  const queryClient = useQueryClient();

  const createRecruiter = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("POST", "/tpo/createCompany", values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["company"] });
      onClose();
    },
    onError: (err) => {
      form.setError("noOfEmployees", err);
    },
  });
  const editRecruiter = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("PUT", "/tpo/updateCompany", {
        ...values,
        companyId: recruiter?._id,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["company"] });
      onClose();
    },
    onError: (error) => {
      form.setError("email", error);
    },
  });
  const onSubmit = (values: FormState) => {
    if (type === "addRecruiter") {
      createRecruiter.mutate(values);
    }
    if (type === "editRecruiter") {
      editRecruiter.mutate(values);
    }
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormInput form={form} name="companyName" label="Company Name" />
          <FormTextArea
            variant="underlined"
            form={form}
            name="companyDesc"
            label="Company Description"
          />
          <FormInput form={form} name="contactNo" label="Contact Number" />
          <FormInput form={form} name="email" label="Company email address" />
          <FormInput form={form} name="website" label="Website" />
          <FormInput
            form={form}
            name="noOfEmployees"
            label="No. Of Employees"
          />

          <SheetFooter>
            <LoaderButton
              isSubmitting={
                type === "editRecruiter"
                  ? editRecruiter.isPending
                  : createRecruiter.isPending
              }
              className="w-full"
            >
              {type === "editRecruiter" ? "Save" : "Create"}
            </LoaderButton>
          </SheetFooter>
        </form>
      </Form>
    </div>
  );
};
