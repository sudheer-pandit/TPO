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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";

const Actions = ({ data }: any) => { 
  const { onDelete, onClose } = useDelete();
  const queryClient = useQueryClient();
  const { jobId } = useParams();

  const deletePlacement = useMutation({
    mutationFn: () =>
      apiConnector("PATCH", "/job/deleteApplication", {
        jobId,
        userId: data._id,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applicant", jobId]});
      onClose();
    },
  });

  const deleteHandler = () => {
    deletePlacement.mutate();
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
        {/* <DropdownMenuItem
      className='flex items-center gap-2'
        onClick={() => onOpen("editJob",{job:data})}
      >
        <Edit className="h-4 w-4"/> Edit
      </DropdownMenuItem> */}
        {/* <DropdownMenuSeparator/> */}
        <DropdownMenuItem
          onClick={() => onDelete(deleteHandler)}
          className="flex items-center gap-2 text-rose-500"
        >
          {" "}
          <Trash className="h-4 w-4" /> Delete Application
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Actions;
