"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, EyeIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const columns = [
  {
    id: "select",
    header: ({ table }: any) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value: any) =>
          table.toggleAllPageRowsSelected(!!value)
        }
        aria-label="Select all"
      />
    ),
    cell: ({ row }: any) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value: any) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "",
    header: "Registration Number",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        
        <p >{data.student.regNo}</p>
      );
    },
  },
  {
    accessorKey: "branch",
    header: "Branch",
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        <p >{data.student.branch.departmentName}</p>
      );
    },
    filterFn: (row:any, columnId:any, filterValue:any) => {
      const data = row.original;
      const branch = data.student.branch.departmentName.toLowerCase();
      return branch.includes(filterValue.toLowerCase());
    },
  },
  {
    accessorKey: "session",
    header: "Session",
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        
        <p >{data.student.session}</p>
      );
    },
    filterFn: (row:any, columnId:any, filterValue:any) => {
      const data = row.original;
      const session = data.student.session;
      return session.includes(filterValue);
    },
  },
 
 
  {
    accessorKey: "marks10th",
    header: "10th Marks",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        
        <p >{data?.student?.marks10th}</p>
      );
    },
  },
  {
    accessorKey: "marks12th",
    header: "12th Marks",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        
        <p >{data?.student?.marks12th}</p>
      );
    },
  },
  {
    accessorKey: "currCGPA",
    header: "CGPA",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        
        <p >{data?.student?.currCGPA}</p>
      );
    },
  },
   {
      accessorKey: "resumeLink",
      header: "Resume",
      cell: ({ row }: any) => {
        const data = row.original;
  
        return (
          <a
            href={data?.student?.resumeLink}
            className="text-muted-foreground"
            target="_blank"
          >
            <EyeIcon
              className={cn(data?.student?.resumeLink && "text-blue-500")}
            />
          </a>
        );
      },
    },
   
  {
    accessorKey: "degree",
    header: "Degree",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        
        <p >{data?.student?.degree}</p>
      );
    },
  },
  {
    accessorKey: "contactNo",
    header: "Contact No.",
  },
  {
    accessorKey: "email",
    header: "Email",
  },

 

  {
    id: "actions",
    header: "Action",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        <Actions data={data} />
        // <p className="text-rose-500">TODO:Edit/Delete</p>
      );
    },
  },
];
