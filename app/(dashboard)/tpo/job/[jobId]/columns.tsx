"use client"

import { Checkbox } from "@/components/ui/checkbox"
import Actions from "./actions"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, EyeIcon } from "lucide-react"
import Link from "next/link"


export const columns = [
    {
        id: "select",
        header: ({ table }:any) => (
          <Checkbox
            checked={
              table?.getIsAllPageRowsSelected() ||
              (table?.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value:any) => table?.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }:any) => (
          <Checkbox
            checked={row?.getIsSelected()}
            onCheckedChange={(value:any) => row?.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "departmentAbbr",
    header: "Branch",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.branch?.departmentAbbr}</p> 
      )
    },
  },
  
  {
    accessorKey: "regNo",
    header: "Registration No",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.regNo}</p> 
      )
    },
  },
  {
    accessorKey: "marks10th",
    header: "10th marks",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.marks10th}</p> 
      )
    },
  },
  {
    accessorKey: "marks12th",
    header: "12th marks",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.marks12th}</p> 
      )
    },
  },
  {
    accessorKey: "currCGPA",
    header: "CGPA",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.currCGPA}</p> 
      )
    },
  },
  {
    accessorKey: "resumeLink",
    header: "Resume",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <a target="_blank" href={data?.student?.resumeLink}><EyeIcon/></a> 
      )
    },
  },
  {
    accessorKey: "session",
    header: "Session",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.session}</p> 
      )
    },
  },
  {
    accessorKey: "degree",
    header: "Degree",
    cell: ({ row }:any) => {
      const data = row.original
      return ( 
            <p>{data?.student?.degree}</p> 
      )
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },

  // all the necessary details should be shown here
  {
    id: "actions",
    header: "Action",
    cell: ({ row }:any) => {
      const data = row.original
 
      return ( 
        <Actions data = {data}/>
        // <p className="text-rose-500">TODO:Edit/Delete</p>
      )
    },
  }
]