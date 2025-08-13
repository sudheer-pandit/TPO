"use client";

import { Checkbox } from "@/components/ui/checkbox";
import Actions from "./actions";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

export const columns = [
  {
    id: "select",
    header: ({ table }: any) => (
      <Checkbox
        checked={
          table?.getIsAllPageRowsSelected() ||
          (table?.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value: any) =>
          table?.toggleAllPageRowsSelected(!!value)
        }
        aria-label="Select all"
      />
    ),
    cell: ({ row }: any) => (
      <Checkbox
        checked={row?.getIsSelected()}
        onCheckedChange={(value: any) => row?.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "regNo",
    header: "Registration No",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    id: "branch",
    header: "Branch",
    cell: ({ row }: any) => {
      const data = row.original;
      return <p className="">{data?.branch?.departmentAbbr}</p>;
    },
    filterFn: (row: any, columnId: any, filterValue: any) => {
      const data = row.original;
      const branchName = data?.branch?.departmentName.toLowerCase();
      const branchAbbr = data?.branch?.departmentAbbr.toLowerCase();
      return branchName.includes(filterValue.toLowerCase()) || branchAbbr.includes(filterValue.toLowerCase());
    },
  },
  {
    accessorKey: "session",
    header: "Session",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "contactNo",
    header: "Contact",
  },
  {
    id: "company",
    header: "Company",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <span>{data!.placementDetails[0]?.company?.companyName}</span>{" "}
                {data!.placementDetails.length - 1 > 0 && (
                  <span className="">
                    {" "}
                    and {data!.placementDetails.length - 1} others
                  </span>
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="space-y-1">
              {data?.placementDetails.map((item: any) => (
                <div key={item._id} className="flex gap-2">
                  <span>{item?.company?.companyName}</span> {" - "}
                  <span>{item?.designation}</span>
                  {item?.package && (
                    <Badge variant="primary">{item?.package} LPA</Badge>
                  )}
                </div>
              ))}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    id: "show",
    header: "Public View",
    cell: ({ row }: any) => {
      const data = row.original;

      return (
        <Badge
          variant={"secondary"}
          className={data.show ? "text-emerald-500" : "text-rose-500"}
        >
          {data.show ? "YES" : "NO"}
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
