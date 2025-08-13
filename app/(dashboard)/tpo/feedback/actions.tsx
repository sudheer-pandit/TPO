import { Button } from "@/components/ui/button";

import { useDelete } from "@/hooks/use-delete";
import { apiConnector } from "@/lib/apiConnector";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash } from "lucide-react";
import React from "react";

const Actions = ({ feedbackId }: { feedbackId: string }) => {
  const { onDelete, onClose } = useDelete();
  const queryClient = useQueryClient();

  const deletePlacement = useMutation({
    mutationFn: () =>
      apiConnector("DELETE", "/tpo/deleteFeedback", { feedbackId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedback"] });
      onClose();
    },
  });

  const deleteHandler = () => {
    deletePlacement.mutate();
  };
  return (
    <Button
      variant={"ghost"}
      onClick={() => onDelete(deleteHandler)}
      className="flex items-center gap-2 text-rose-500"
    >
      {" "}
      <Trash className="h-4 w-4" />
    </Button>
  );
};

export default Actions;
