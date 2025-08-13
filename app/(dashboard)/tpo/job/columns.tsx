"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import Link from "next/link";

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
    accessorKey: "company",
    header: "Company Name",
    cell: ({ row }: any) => {
      const data = row.original;
      return <p>{data?.company?.companyName}</p>;
    },
  },
  {
    accessorKey: "branch",
    header: "Branch",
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
