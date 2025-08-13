import { FormComboBox } from "@/components/custom/form-combo-box";
import { FormInput } from "@/components/custom/form-input";
import { Form } from "@/components/ui/form";
import { Plus, Trash } from "lucide-react";
import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { ScrollAreaHidden } from "../ui/scroll-area-hidden";
import { useSheet } from "@/hooks/use-sheet";

const formSchema = z.object({
  round: z.string({
    required_error: "Please enter name",
  }),
  students: z.array(z.string()).nonempty(),
});

const AddResultSheet = () => {
    const { isOpen, type, onClose } = useSheet();

    const isSheetOpen =
      isOpen && (type === "addResult");
  
    return (
      <Sheet open={isSheetOpen} onOpenChange={onClose}>
        <SheetContent>
          <SheetHeader className="border-b mb-5">
            <SheetTitle>
              Add Student Result
            </SheetTitle>
          </SheetHeader>
          <ScrollAreaHidden className="h-[calc(100vh_-_120px)]">
            <AddResult />
          </ScrollAreaHidden>
        </SheetContent>
      </Sheet>
    );
};

export default AddResultSheet;

const AddResult = () => {
  const form = useForm();

  const {data} = useSheet();
  const {rounds} = data;

  const onSubmit = () => {};
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormComboBox options={rounds} form={form} name="round" label="round" />
      </form>
    </Form>
  );
};

const AddStudent = ({ form }: any) => {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "students",
  });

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
          {/* <FormComboBox
            form={form}
            options={company}
            name={`placementDetails.${index}.company`}
            label="Company"
          /> */}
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
