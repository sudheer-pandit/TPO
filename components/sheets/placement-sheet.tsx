import React, { useEffect, useState } from "react";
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
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import LoaderButton from "../custom/loader-button";
import { apiConnector } from "@/lib/apiConnector";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Department } from "@/types/department";
import { FormComboBox } from "../custom/form-combo-box";
import { generateSessions } from "@/lib/generateSession";
import { ScrollAreaHidden } from "../ui/scroll-area-hidden";
import UploadImage from "../common/upload-image";
import { FormCheckBox } from "../custom/form-checkbox";
import { Plus, Trash } from "lucide-react";
import { toast } from "sonner";

const placementDetailsSchema = z.object({
  _id : z.string().optional(),
  company: z.string({
    required_error: "Please select the Company",
  }),
  designation: z
    .string({
      required_error: "Please select the Company",
    })
    .optional(),
  package: z
    .string({
      required_error: "Please enter the Package",
      invalid_type_error: "Please enter package in number",
    })
    .optional(),
});

const formSchema = z.object({
  userId: z.string().optional(),
  name: z.string({
    required_error: "Please enter name",
  }),
  regNo: z.string({
    required_error: "Please enter Registration Number",
  }),
  email: z
    .string({
      required_error: "Please enter Email address",
    })
    .optional(),
  contactNo: z
    .string({
      required_error: "Please enter Contact Number",
      invalid_type_error: "Please enter in valid number",
    })
    .optional(),
  session: z.string({
    required_error: "Please select the session",
  }),
  branch: z.string({
    required_error: "Please select your Branch",
  }),
  placementDetails: z.array(placementDetailsSchema).nonempty(),
  show: z.boolean().optional(),
});

type FormState = z.infer<typeof formSchema>;

const PlacementSheet = () => {
  const { isOpen, type, onClose } = useSheet();

  const isSheetOpen =
    isOpen && (type === "addPlacement" || type === "editPlacement");

  return (
    <Sheet open={isSheetOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader className="border-b mb-5">
          <SheetTitle>
            {type === "editPlacement"
              ? "Edit Placement record"
              : "Add Placement record"}
          </SheetTitle>
        </SheetHeader>
        <ScrollAreaHidden className="h-[calc(100vh_-_120px)]">
          <PlacementForm />
        </ScrollAreaHidden>
      </SheetContent>
    </Sheet>
  );
};

export default PlacementSheet;

const PlacementForm = () => {
  const { type, data, onClose } = useSheet();

  const { placement } = data;
  const [file, setFile] = useState(placement?.image);
  const restructurePlacementDetails = placement?.placementDetails.map((details:any)=> ({
    ...details,
    company : details.company._id,
    package: details?.package?.toString(),
  })) ||  [{}];
  
  const value = {
    ...placement,
    show : placement?.show || false,
    branch: placement?.branch?._id, 
    placementDetails: restructurePlacementDetails,
    userId : placement?.userId ?? "",
  };
  // console.log(placement?.show);
  const form = useForm<FormState>({
    resolver: zodResolver(formSchema),
    values: value,
  });

  const queryClient = useQueryClient();

  const { data: branchResponse } = useQuery({
    queryKey: ["department"],
    queryFn: () => apiConnector("GET", "/getAllDepartment"),
  });

  const { data: studentResponse } = useQuery({
    queryKey: ["student", form.watch("session")],
    queryFn: () =>
      apiConnector("GET", `/tpo/getStudentBySession?session=${form.watch("session")}`),
    enabled: !!form.watch("session"),
  });

  const studentOption = studentResponse?.map((item: any) => ({
    label: `${item.student.regNo} - ${item.name}`,
    value: item._id,
  }));
  const branch = branchResponse?.map((item: Department) => ({
    label: `${item.departmentCode} - ${item.departmentName}`,
    value: item._id,
  }));

  const create = useMutation({
    mutationFn: (values: any) =>
      apiConnector("POST", "/tpo/createPlacement", values),
    onSuccess: () => {
      toast.success("Placement Details added successfully");
      queryClient.invalidateQueries({ queryKey: ["placement"] });
      onClose();
    },
    onError: (error) => {
      toast.error("Error in adding Placement Details");

      // form.setError("package", error);
    },
  });
  const edit = useMutation({
    mutationFn: (values: any) =>
      apiConnector("PUT", "/tpo/updatePlacement", values),
    onSuccess: () => {
      toast.success("Placement Details updated successfully");
      queryClient.invalidateQueries({ queryKey: ["placement"] });
      onClose();
    },
    onError: (error) => {
      // form.setError("package", error);
      toast.error("Error in updating placement details")
    },
  });
  const onSubmit = (values: FormState) => {
    const formData = new FormData();
    formData.append("image", file as File);
    formData.append("name", values.name);
    formData.append("regNo", values.regNo);
    formData.append("email", values?.email || "");
    formData.append("contactNo", values?.contactNo || "");
    formData.append("session", values.session);
    formData.append("branch", values.branch);
    formData.append("placementDetail", JSON.stringify(values.placementDetails));
    formData.append("userId", values.userId || "");
    formData.append("show", values.show?.toString() || "false");

    if (type === "addPlacement") {
      create.mutate(formData);
    }
    if (type === "editPlacement") {
      formData.append("placementId", placement._id);
      edit.mutate(formData);
    }
  };

  useEffect(() => {
    if (form.watch("userId") && type === "addPlacement") {
      const selectedStudnet = studentResponse?.find(
        (student: any) => student._id === form.watch("userId")
      );
      form.setValue("name", selectedStudnet.name);
      form.setValue("email", selectedStudnet.email);
      form.setValue("contactNo", selectedStudnet.contactNo);
      form.setValue("regNo", selectedStudnet.student.regNo);
      form.setValue("branch", selectedStudnet.student.branch); 
    } else {
      form.resetField("name");
      form.resetField("email");
      form.resetField("contactNo");
      form.resetField("regNo");
      form.resetField("branch"); 
      
    }
  }, [form, studentResponse,type,form.watch("userId")]);
  useEffect(() => {
    form.resetField("userId");
  }, [form.watch("session")]);
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 pb-2">
        <UploadImage setFile={setFile} file={file} />
        <FormComboBox
          form={form}
          options={generateSessions()}
          name="session"
          label="Session"
        />
        {form.watch("session") && <FormComboBox
          form={form}
          options={studentOption}
          name="userId"
          label="Student"
        />}
        <FormInput
          form={form}
          disabled={!!form.getValues("userId")}
          name="name"
          label="Name"
        />
        <FormInput
          form={form}
          disabled={!!form.getValues("userId")}
          name="regNo"
          label="Registration Number"
        />
        <FormInput
          form={form}
          disabled={!!form.getValues("userId")}
          name="email"
          label="Email"
        />
        <FormInput
          form={form}
          disabled={!!form.getValues("userId")}
          name="contactNo"
          label="Contact Number"
        />
        <FormComboBox
          form={form}
          disabled={!!form.getValues("userId")}
          options={branch}
          name="branch"
          label="Branch"
        />

        <PlacementDetails form={form} />
        <FormCheckBox
          form={form}
          name="show"
          label="Want to show this placement to others ?"
        />
        <SheetFooter>
          <LoaderButton
            isSubmitting={
              type === "editPlacement" ? edit.isPending : create.isPending
            }
            className="w-full my-1 mb-4"
          >
            {type === "editPlacement" ? "Save" : "Create"}
          </LoaderButton>
        </SheetFooter>
      </form>
    </Form>
  );
};

const PlacementDetails = ({ form }: any) => {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "placementDetails",
  });

  const { data: companyResponse } = useQuery({
    queryKey: ["company"],
    queryFn: () => apiConnector("GET", "/tpo/getAllCompany"),
  });
  const company = companyResponse?.map((item: any) => ({
    label: `${item.companyName}`,
    value: item._id,
  }));

  const addDetailHandler = () => {
    const currentPlacementDetails = form.getValues("placementDetails");
    const index = currentPlacementDetails.length - 1;
    const lastPlacementDetail = currentPlacementDetails[index];

    // Check if the last placement detail is filled
    if (lastPlacementDetail.company) {
      append({});
    } else {
      // alert(
      //   "Please fill the current placement details before adding a new one."
      // );
      toast.error("Please fill the current placement details before adding a new one.")
      // form.setError(
      //   `placementDetails.${index}.package`,
      //   "Please fill the current placement details before adding a new one."
      // );
    }
  };

  const removeDetailHandler = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  return (
    <>
      {fields.map((field, index) => (
        <div key={field.id} className="border rounded-lg p-2">
          <div className="flex items-center justify-between mb-2">
            <p className="text-muted-foreground">
              Placement Detail - {index + 1}
            </p>
            <button
              onClick={() => removeDetailHandler(index)}
              type="button"
              className="text-rose-500"
            >
              {" "}
              <Trash className="w-4 h-4" />{" "}
            </button>
          </div>
          <FormComboBox
            form={form}
            options={company}
            name={`placementDetails.${index}.company`}
            label="Company"
          />
          <FormInput
            form={form}
            name={`placementDetails.${index}.designation`}
            label="Designation"
          />
          <FormInput
            form={form}
            name={`placementDetails.${index}.package`}
            label="Package (in LPA)"
          />
        </div>
      ))}
      <div className="flex w-full items-center justify-end">
        <button
          type="button"
          className="text-primary flex items-center justify-center gap-1"
          onClick={addDetailHandler}
        >
          {" "}
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>
    </>
  );
};
