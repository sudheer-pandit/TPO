"use client"

import { Button } from "@/components/ui/button"
import Actions from "./actions" 
import { ArrowUpDown } from "lucide-react"

export const columns = [
  {
    accessorKey: "departmentCode",
    header: "Department Code",
  },
  {
    accessorKey: "degree",
    header: ({ column }:any) => {
      return (
        <Button
          variant="ghost"
          className="-ml-5"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Degree
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "departmentName",
    header: "Department Name",
  },
  {
    accessorKey: "departmentAbbr",
    header: "Department Abbriviation",
  },
  
  // {
  //   id: "actions",
  //   header: "Action",
  //   cell: ({ row }:any) => {
  //     const data = row.original
  //     return ( 
  //       <Actions data = {data}/>
  //     )
  //   },
  // },
]