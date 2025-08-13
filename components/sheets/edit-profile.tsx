import React, { useEffect } from "react";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "../ui/sheet";
import { useSheet } from "@/hooks/use-sheet";
import { Form } from "../ui/form";
import { FormInput } from "../custom/form-input";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form"; 
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector"; 
import LoaderButton from "../custom/loader-button";
import { FormSelectShad } from "../custom/form-select-shad";

const formSchema = z.object({
  currCGPA: z.string({
    required_error: "Please enter your current cgpa",
  }),
  marks10th: z.string({
    required_error: "Please enter your 10th marks",
  }),
  marks12th: z.string({
    required_error: "Please enter your 12th marks",
  }),
  resumeLink: z.string({
    required_error: "Please enter your resume",
  }),
});

type FormState = z.infer<typeof formSchema>;

const EditProfileSheet = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen =
    isOpen && (type === "editProfile");

 
  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>{type === "editDepartment" ? "Edit Department" : "Add Department" }</SheetTitle>
        </SheetHeader>
        <EditProfileForm/>
      </SheetContent>
    </Sheet>
  );
};

export default EditProfileSheet;

const EditProfileForm = () => {
  
  const {type, data, onClose } = useSheet();

  const {profile} = data;
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    values : profile
  });

  const queryClient = useQueryClient();
  const createDepartment = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("POST", "/tpo/createDepartment", values),
    onSuccess: () => {
      onClose();
      queryClient.invalidateQueries({ queryKey: ["department"] });
    },
    onError: (err) => {
      form.setError("resumeLink",err);
    }
  });
  const editDepartment = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("PUT", "/auth/updateProfile", values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["department"] });
      onClose();
    },
    // onError: (err) => {
    //   form.setError("departmentAbbr",err);
    // }
  });
  const onSubmit = (values: FormState) => {
    if(type ==="addDepartment"){
      createDepartment.mutate(values);
    }
    if(type ==="editDepartment"){
      editDepartment.mutate(values);
    }
  };
  const options = [
    {
      label : "B.Tech",
      value : "B.Tech"
    },
    {
      label : "M.Tech",
      value : "M.Tech"
    }
  ]  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* <FormSelectShad options={options} form={form} name="currCGPA" label="Select CGPA "/> */}
        <FormInput form={form} name="currCGPA" label="Current CGPA" />
        <FormInput form={form} name="marks10th" label="10th Marks" />
        <FormInput form={form} name="marks12th" label="12th Marks" />
        <FormInput
          form={form}
          name="resumeLink"
          label="Resume Link"
        />
        <SheetFooter>
          <LoaderButton isSubmitting={type === "editDepartment" ? editDepartment.isPending : createDepartment.isPending} className="w-full">{type === "editDepartment" ? "Save" : "Create"}</LoaderButton>
        </SheetFooter>
      </form>
    </Form>
  );
};
