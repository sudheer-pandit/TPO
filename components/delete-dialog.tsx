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
} from "@/components/ui/alert-dialog"
import { useDelete } from "@/hooks/use-delete" 

 
const DeleteDialog = () => {

    const {isOpen,deleteHandler,onClose,data} = useDelete();

    const isModalOpen = isOpen && data === ""
  return (
    <AlertDialog open={isModalOpen} onOpenChange={onClose}> 
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
        <AlertDialogDescription>
          This action cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel className="offset-none">Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={deleteHandler}>Delete</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
  
  )
}

export default DeleteDialog