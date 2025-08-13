"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export const columns = [
  // {
  //   id: "select",
  //   header: ({ table }: any) => (
  //     <Checkbox
  //       checked={
  //         table.getIsAllPageRowsSelected() ||
  //         (table.getIsSomePageRowsSelected() && "indeterminate")
  //       }
  //       onCheckedChange={(value: any) =>
  //         table.toggleAllPageRowsSelected(!!value)
  //       }
  //       aria-label="Select all"
  //     />
  //   ),
  //   cell: ({ row }: any) => (
  //     <Checkbox
  //       checked={row.getIsSelected()}
  //       onCheckedChange={(value: any) => row.toggleSelected(!!value)}
  //       aria-label="Select row"
  //     />
  //   ),
  //   enableSorting: false,
  //   enableHiding: false,
  // },
  {
    accessorKey: "companyName",
    header: ({ column }: any) => {
      return (
        <Button
          variant="ghost"
          className="-ml-5"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Company Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "companyDesc",
    header: "Company Description",
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        <Popover>
          {/* <PopoverTrigger className="break-words">
            {data?.companyDesc.slice(0, 100)}...
          </PopoverTrigger> */}
          <PopoverTrigger
            className="break-words truncate"
            style={{
              display: "inline-block",
              maxWidth: "200px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {data?.companyDesc}
          </PopoverTrigger>
          <PopoverContent className="break-words">
            {data?.companyDesc}
          </PopoverContent>
        </Popover>
      );
    },
  },
  {
    accessorKey: "contactNo",
    header: "Contact Number",
  },
  {
    accessorKey: "email",
    header: "Company Email",
  },
  {
    accessorKey: "website",
    header: "Website",
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        <a className="text-blue-500" target="_blank" href={`${data?.website}`}>
          {data?.website}
        </a>
      );
    },
  },
  {
    accessorKey: "noOfEmployees",
    header: "No of Emp.",
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }: any) => {
      const data = row.original;

      return <Actions data={data} />;
    },
  },
];
