"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
  ColumnFiltersState,
  getFilteredRowModel,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "./ui/button";
import { Input } from "@nextui-org/react";
import React from "react";
import { ChevronLeft, ChevronRight, DownloadIcon } from "lucide-react";

import { mkConfig, generateCsv, download } from "export-to-csv";
import Loader from "./custom/loader";
import { FormComboBox } from "./custom/form-combo-box";
import { generateSessions } from "@/lib/generateSession";
import { SessionDropDown } from "./session-dropdown";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  isLoading: boolean;
  downloadCSV?: boolean;
}

const csvConfig = mkConfig({
  fieldSeparator: ",",
  decimalSeparator: ".",
  useKeysAsHeaders: true,
  filename: "Student Record TPO",
});

export function DataTable<TData, TValue>({
  columns,
  data,
  isLoading,
  downloadCSV = false,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  });

  const exportExcel = (rows: any) => {
    const rowData = rows.map(({ original }: any) => ({
      Name: original.name,
      Email: original.email,
      "Contact No.": original.contactNo,
      "Registration No.": original?.student?.regNo,
      Branch: original?.student?.branch?.departmentName,
      Session: original?.student?.session,
      "10th Marks": original?.student?.marks10th,
      "12th Marks": original?.student?.marks12th,
      "Current CGPA": original?.student?.currCGPA,
    }));
    const csv = generateCsv(csvConfig)(rowData);
    download(csvConfig)(csv);
  };

  return (
    <div className="bg-faded-background p-1 py-2 rounded-lg">
      <div className="flex items-center justify-between  mb-2 px-1">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Filter by name..."
            value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
            onChange={(event: any) =>
              table.getColumn("name")?.setFilterValue(event.target.value)
            }
            className="max-w-[200px]"
          />
          <Input
            placeholder="Filter by branch..."
            value={
              (table.getColumn("branch")?.getFilterValue() as string) ?? ""
            }
            onChange={(event: any) =>
              table.getColumn("branch")?.setFilterValue(event.target.value)
            }
            className="max-w-[200px]"
          />

          <SessionDropDown
            onChange={(value: string) => {
              table.getColumn("session")?.setFilterValue(value);
            }}
          />
          {/* <Input
            placeholder="Filter by session..."
            value={
              (table.getColumn("session")?.getFilterValue() as string) ?? ""
            }
            onChange={(event: any) =>
              table.getColumn("session")?.setFilterValue(event.target.value)
            }
          /> */}
        </div>
        {downloadCSV && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportExcel(table.getFilteredRowModel().rows)}
          >
            <DownloadIcon className="mr-2 size-4" aria-hidden="true" />
            Export
          </Button>
        )}
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead className="" key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <Loader />
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {!isLoading && (
        <div className="flex items-center justify-between space-x-2 py-4 px-2">
          <div className="flex-1 text-sm text-muted-foreground">
            {table?.getFilteredSelectedRowModel()?.rows?.length} of{" "}
            {table?.getFilteredRowModel()?.rows?.length} row(s) selected.
          </div>

          <Pagination className="w-fit">
            <PaginationContent>
              <PaginationItem>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table?.previousPage()}
                  disabled={!table?.getCanPreviousPage()}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink>1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink>{table?.getPageCount()}</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table?.nextPage()}
                  disabled={!table?.getCanNextPage()}
                >
                  {/* <PaginationNext href="#" /> */}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
