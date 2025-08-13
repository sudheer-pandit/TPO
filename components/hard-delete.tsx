import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useDelete } from "@/hooks/use-delete";
import { Form } from "./ui/form";
import { useForm } from "react-hook-form";
import { FormInput } from "./custom/form-input";
import { Button } from "./ui/button";

const HardDeleteDialog = () => {
  const { isOpen, deleteHandler, data, onClose } = useDelete();

  const form = useForm({
    defaultValues: {
      message :""
    }
  });

  const onSubmit = (value: any) => {
    if (value.message === data) {
      deleteHandler();
    } else {
      form.setError("message", {
        type: "custom",
        message: "Text Does not match",
      });
    }
  };

  const closeHandler = () =>{
    form.reset();
    onClose();
  }

  const isModalOpen = isOpen && data !== "";
  return (
    <AlertDialog open={isModalOpen} onOpenChange={closeHandler}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="text-rose-500 font-semibold text-lg">{data}</div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormInput
              name="message"
              form={form}
              label="Message"
              placeholder="Enter the above text..."
            />
            <AlertDialogFooter className="mt-3">
              <AlertDialogCancel className="offset-none">
                Cancel
              </AlertDialogCancel>
              {/* <AlertDialogAction className="w-fit p-0"> */}
              <Button>Delete</Button>
              {/* </AlertDialogAction> */}
            </AlertDialogFooter>
          </form>
        </Form>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default HardDeleteDialog;
