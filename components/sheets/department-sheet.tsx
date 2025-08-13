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
import { FormComboBox } from "../custom/form-combo-box";

const formSchema = z.object({
  degree: z.string({
    required_error: "Please select a degree",
  }),
  departmentName: z.string({
    required_error: "Please enter your name",
  }),
  departmentCode: z.string({
    required_error: "Please enter your Contact Number",
  }),
  departmentAbbr: z.string({
    required_error: "Please enter email address",
  }),
});

type FormState = z.infer<typeof formSchema>;

const DepartmentSheet = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen =
    isOpen && (type === "addDepartment" || type === "editDepartment");

 
  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>{type === "editDepartment" ? "Edit Department" : "Add Department" }</SheetTitle>
        </SheetHeader>
        <DepartmentForm/>
      </SheetContent>
    </Sheet>
  );
};

export default DepartmentSheet;

const DepartmentForm = () => {
  
  const {type, data, onClose } = useSheet();

  const {department} = data;
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    values : department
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
      form.setError("departmentAbbr",err);
    }
  });
  const editDepartment = useMutation({
    mutationFn: (values: FormState) =>
      apiConnector("PUT", "/tpo/updateDepartment", {...values,departmentId : department?._id}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["department"] });
      onClose();
    },
    onError: (err) => {
      form.setError("departmentAbbr",err);
    }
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
        <FormComboBox options={options} form={form} name="degree" label="Select Degree"/>
        <FormInput form={form} name="departmentName" label="Department Name" />
        <FormInput form={form} name="departmentCode" label="Department Code" />
        <FormInput
          form={form}
          name="departmentAbbr"
          label="Department Abbreviation"
        />
        <SheetFooter>
          <LoaderButton isSubmitting={type === "editDepartment" ? editDepartment.isPending : createDepartment.isPending} className="w-full">{type === "editDepartment" ? "Save" : "Create"}</LoaderButton>
        </SheetFooter>
      </form>
    </Form>
  );
};
