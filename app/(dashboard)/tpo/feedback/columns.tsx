"use client";

import Actions from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const columns = [
  // {
  //     id: "select",
  //     header: ({ table }:any) => (
  //       <Checkbox
  //         checked={
  //           table.getIsAllPageRowsSelected() ||
  //           (table.getIsSomePageRowsSelected() && "indeterminate")
  //         }
  //         onCheckedChange={(value:any) => table.toggleAllPageRowsSelected(!!value)}
  //         aria-label="Select all"
  //       />
  //     ),
  //     cell: ({ row }:any) => (
  //       <Checkbox
  //         checked={row.getIsSelected()}
  //         onCheckedChange={(value:any) => row.toggleSelected(!!value)}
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
    cell: ({ row }: any) => {
      const data = row.original;
      return <span>{data?.givenBy.name}</span>;
    },
  },
  {
    accessorKey: "regNo",
    header: "Reg No.",
    cell: ({ row }: any) => {
      const data = row.original;
      return <span>{data?.givenBy?.student?.regNo}</span>;
    },
  },
  {
    accessorKey: "feedbackType",
    header: "Feedback Type",
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        <Badge
          variant={"primary"}
          className={cn(
            data?.feedbackType === "Suggestion" &&
              "bg-emerald-500/10 text-emerald-500"
          )}
        >
          {data?.feedbackType}
        </Badge>
      );
    },
  },
  {
    accessorKey: "subject",
    header: "Subject",
  },
  {
    accessorKey: "message",
    header: "Message",
    cell: ({ row }: any) => {
      const data = row.original;
      return (
        <Popover>
          <PopoverTrigger className="break-words">
            {data?.message.slice(0, 25)}...
          </PopoverTrigger>
          <PopoverContent className="break-words">
            {data?.message}
          </PopoverContent>
        </Popover>
      );
    },
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }: any) => {
      const data = row.original;
      return <Actions feedbackId={data?._id} />;
    },
  },
];
