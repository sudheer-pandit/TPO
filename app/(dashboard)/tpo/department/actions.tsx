import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useDelete } from '@/hooks/use-delete'
import { useSheet } from '@/hooks/use-sheet'
import { apiConnector } from '@/lib/apiConnector'
import { Department } from '@/types/department'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Edit, MoreHorizontal, Trash } from 'lucide-react'
import React from 'react'

const Actions= ({data}:{data : Department}) => {
  const {onOpen} = useSheet();
  const {onDelete,onClose} = useDelete();
  const queryClient = useQueryClient();
  const deleteDepartment = useMutation({
    mutationFn: (departmentId:string) =>
      apiConnector("DELETE", "/tpo/deleteDepartment", {departmentId}),
    onSuccess: () => {
      onClose();
      queryClient.invalidateQueries({ queryKey: ["department"] });
    },
  });

  const deleteHandler = () => {
    deleteDepartment.mutate(data._id);
  }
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
      className='flex items-center gap-2'
        onClick={() => onOpen("editDepartment",{department:data})}
      >
        <Edit className="h-4 w-4"/> Edit
      </DropdownMenuItem>
      <DropdownMenuSeparator/>
      <DropdownMenuItem onClick={()=> onDelete(deleteHandler,data.departmentName)} className='flex items-center gap-2 text-rose-500'> <Trash className="h-4 w-4"/> Delete</DropdownMenuItem> 
    </DropdownMenuContent>
  </DropdownMenu>
  )
}

export default Actions;