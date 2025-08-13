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
import { Mail, Phone } from "lucide-react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiConnector } from "@/lib/apiConnector";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { formatDate } from "@/lib/formatDate";
import { Badge } from "../ui/badge";

const formSchema = z.object({
  email: z
    .string({
      message: "Please enter the email of recruiter",
    })
    .email({
      message: "Please enter a valid email address",
    }),
});

type FormState = z.infer<typeof formSchema>;

const ManageRecruiterCredentails = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen = isOpen && type === "manageRecruiterCredentails";

  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>Create Credentials for Recruiter</SheetTitle>
        </SheetHeader>
        <ScrollAreaHidden className="h-[calc(100vh_-_120px)]">
          <CredentailsForm />
        </ScrollAreaHidden>
      </SheetContent>
    </Sheet>
  );
};

export default ManageRecruiterCredentails;

const CredentailsForm = () => {
  const { onClose, data } = useSheet();

  const { recruiter } = data;
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
  });

  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (values: any) =>
      apiConnector("POST", "/tpo/createRecruiterCredential", values),
    onSuccess: () => {
      onClose();
      queryClient.invalidateQueries({ queryKey: ["company"] });
    },
  });
  const onSubmit = (data: FormState) => {
    const values = {
      email: data.email,
      companyId: recruiter?._id,
    };

    create.mutate(values);
  };
  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormInput form={form} name="email" label="Recruiter Email" />
          <FormDescription>
            Enter email address of recruiter or HR
          </FormDescription>
          <div className="justify-end flex">
            <Button>
              <Mail className="w-4 h-4 mr-2" /> Send Mail
            </Button>
          </div>
        </form>
      </Form>
      <div className="my-5">
        {recruiter?.managedBy?.map((item: any) => (
          <RecruiterCard key={item._id} data={item} />
        ))}
      </div>
    </div>
  );
};

const RecruiterCard = ({ data }: any) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{data?.name}</CardTitle>
        <CardDescription>
          <p className="flex items-center gap-2">
            {" "}
            <Mail className="w-4 h-4" /> {data?.email}
          </p>
          <p className="flex items-center gap-2">
            {" "}
            <Phone className="w-4 h-4" /> {data?.contactNo}
          </p>
        </CardDescription>
      </CardHeader>
      <CardFooter className="text-xs justify-end">
        <Badge variant={"secondary"}>{formatDate(data?.createdAt)}</Badge>
      </CardFooter>
    </Card>
  );
};
