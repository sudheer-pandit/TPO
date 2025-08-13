"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { filterFns } from "@tanstack/react-table";

export const columns = [
  // {
  //     id: "select",
  //     header: ({ table }:any) => (
  //       <Checkbox
  //         checked={
  //           table?.getIsAllPageRowsSelected() ||
  //           (table?.getIsSomePageRowsSelected() && "indeterminate")
  //         }
  //         onCheckedChange={(value:any) => table?.toggleAllPageRowsSelected(!!value)}
  //         aria-label="Select all"
  //       />
  //     ),
  //     cell: ({ row }:any) => (
  //       <Checkbox
  //         checked={row?.getIsSelected()}
  //         onCheckedChange={(value:any) => row?.toggleSelected(!!value)}
  //         aria-label="Select row"
  //       />
  //     ),
  //     enableSorting: false,
  //     enableHiding: false,
  //   },
  {
    accessorKey: "title",
    header: "Job Title",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        <Link className="text-indigo-500" href={`job/${data._id}`}>
          {data.title}
        </Link>
      );
    },
  },
  // {
  //   accessorKey: "description",
  //   header: "Job Description",
  // },
  {
    accessorKey: "branch",
    header: "Branch",
    filterFn: (row: any, columnId: any, filterValue: any) => {
      const data = row.original;
      const branch = data?.branch;
      return branch.find((item: any) =>
        item?.departmentName?.toLowerCase().includes(filterValue?.toLowerCase())
      )
        ? true
        : false;
    },
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        <div>
          {data?.branch?.map((item: any) => (
            <p key={item._id}>{item?.departmentName}</p>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "session",
    header: "Session",
  },
  {
    accessorKey: "package",
    header: "Package (in LPA)",
  },
  {
    accessorKey: "placementDrive",
    header: "Placement Drive",
    cell: ({ row }: any) => {
      const data = row.original;

      return data?.placementDrive ? (
        <Badge variant={"secondary"} className="text-emerald-500">
          Yes
        </Badge>
      ) : (
        <Badge variant={"secondary"} className="text-rose-500">
          No
        </Badge>
      );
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
