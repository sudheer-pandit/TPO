"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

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
    header: "Student Name",
  },
  {
    accessorKey: "regNo",
    header: "Registration No.",
    cell: ({ row }: any) => {
      const data = row.original;

      return <p>{data?.student?.regNo}</p>;
    },
  },

  {
    accessorKey: "branch",
    header: "Branch",
    cell: ({ row }: any) => {
      const data = row.original;
      return <p>{data?.student?.branch?.departmentName}</p>;
    },
    filterFn: (row: any, columnId: any, filterValue: any) => {
      const data = row.original;
      const branch = data.student?.branch?.departmentName?.toLowerCase();
      return branch.includes(filterValue.toLowerCase());
    },
  },
  {
    accessorKey: "session",
    header: "Session",
    cell: ({ row }: any) => {
      const data = row.original;

      return <p>{data?.student?.session}</p>;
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
    accessorKey: "organisationType",
    header: "Type",
    cell: ({ row }: any) => {
      const data = row.original;

      return <p>{data?.alumni?.organisationType}</p>;
    },
  }, 
  {
    accessorKey: "organization",
    header: "Organisation",
    cell: ({ row }: any) => {
      const data = row.original;

      return <p>{data?.alumni?.organisation}</p>;
    },
  },
  {
    accessorKey: "designation",
    header: "Designation",
    cell: ({ row }: any) => {
      const data = row.original;

      return <p>{data?.alumni?.designation}</p>;
    },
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
