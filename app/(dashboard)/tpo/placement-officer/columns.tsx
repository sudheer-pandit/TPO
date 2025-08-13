"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

export const columns = [
  //   {
  //     id: "select",
  //     header: ({ table }: any) => (
  //       <Checkbox
  //         checked={
  //           table?.getIsAllPageRowsSelected() ||
  //           (table?.getIsSomePageRowsSelected() && "indeterminate")
  //         }
  //         onCheckedChange={(value: any) =>
  //           table?.toggleAllPageRowsSelected(!!value)
  //         }
  //         aria-label="Select all"
  //       />
  //     ),
  //     cell: ({ row }: any) => (
  //       <Checkbox
  //         checked={row?.getIsSelected()}
  //         onCheckedChange={(value: any) => row?.toggleSelected(!!value)}
  //         aria-label="Select row"
  //       />
  //     ),
  //     enableSorting: false,
  //     enableHiding: false,
  //   },
  {
    accessorKey: "name",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          className="-ml-5"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    id: "Department",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          className="-ml-5"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Department
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }: any) => {
      const data = row.original;
      return <p className="">{data?.tpoDetails?.department?.departmentName}</p>;
    },
  },

  {
    accessorKey: "contactNo",
    header: "Contact",
  },
  //   {
  //     id: "actions",
  //     header: "Action",
  //     cell: ({ row }: any) => {
  //       const data = row.original;
  //       return <Actions data={data} />;
  //     },
  //   },
];
