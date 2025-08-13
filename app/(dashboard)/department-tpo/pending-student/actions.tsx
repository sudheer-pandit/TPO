import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDelete } from "@/hooks/use-delete";
import { useSheet } from "@/hooks/use-sheet";
import { apiConnector } from "@/lib/apiConnector";
import { Department } from "@/types/department";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Edit, MoreHorizontal, Trash } from "lucide-react";
import React from "react";

const Actions = ({ data }: { data: Department }) => {
  const { onOpen } = useSheet();
  const { onDelete, onClose } = useDelete();
  const queryClient = useQueryClient();

  const deleteUser = useMutation({
    mutationFn: (userId: string) =>
      apiConnector("DELETE", "/tpo/deleteStudent", { userId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingstudent"] });
      onClose();
    },
  });

  const approvedUser = useMutation({
    mutationFn: (userId: string) =>
      apiConnector("PATCH", "/tpo/approveUser", { userId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingstudent"] }); 
    },
  });
  const deleteHandler = () => {
    deleteUser.mutate(data._id);
  };
  const approveHandler = () => {
    approvedUser.mutate(data._id);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          className="flex items-center gap-2"
          onClick={approveHandler}
        >
          <Check className="h-4 w-4" /> Approve
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onDelete(deleteHandler)}
          className="flex items-center gap-2 text-rose-500"
        >
          {" "}
          <Trash className="h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Actions;
