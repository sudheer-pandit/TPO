import React from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { useSheet } from "@/hooks/use-sheet";
import { Form, FormDescription } from "../ui/form";
import { useForm } from "react-hook-form";
import { FormInput } from "../custom/form-input";
import { ScrollAreaHidden } from "../ui/scroll-area-hidden";
import { Button } from "../ui/button";
import { Mail } from "lucide-react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiConnector } from "@/lib/apiConnector";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormComboBox } from "../custom/form-combo-box";
import { Department } from "@/types/department";

const formSchema = z.object({
  email: z
    .string({
      message: "Please enter the email of recruiter",
    })
    .email({
      message: "Please enter a valid email address",
    }),
  department: z.string({
    message: "Please select department",
  }),
});

type FormState = z.infer<typeof formSchema>;

const CreateTnPOfficerCredentails = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen = isOpen && type === "tnpOfficerCredentail";

  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>Create Credentials for TnP Officer</SheetTitle>
        </SheetHeader>
        <ScrollAreaHidden className="h-[calc(100vh_-_120px)]">
          <CredentailsForm />
        </ScrollAreaHidden>
      </SheetContent>
    </Sheet>
  );
};

export default CreateTnPOfficerCredentails;

const CredentailsForm = () => {
  const { onClose } = useSheet();

  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
  });

  const { data: branchResponse } = useQuery({
    queryKey: ["department"],
    queryFn: () => apiConnector("GET", "/getAllDepartment"),
  });
  const branch = branchResponse?.map((item: Department) => ({
    label: `${item.departmentCode} - ${item.departmentName}`,
    value: item._id,
  }));
  const create = useMutation({
    mutationFn: (values: any) =>
      apiConnector("POST", "/tpo/createTnPOfficerCredential", values),
    onSuccess: () => {
      toast.success("Mail send successfully");
      onClose();
    },
    onError: (err: any) => {
      form.setError("department", err);
    },
  });
  const onSubmit = (data: FormState) => {
    const values = {
      email: data.email,
      departmentId: data.department,
    };
    create.mutate(values);
  };
  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <FormInput form={form} name="email" label="TnP Officer Email" />
            <FormDescription>
              Enter email address of TnP Officer
            </FormDescription>
          </div>
          <FormComboBox
            form={form}
            options={branch}
            name="department"
            label="Department"
          />
          <div className="justify-end flex">
            <Button>
              <Mail className="w-4 h-4 mr-2" /> Send Mail
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
