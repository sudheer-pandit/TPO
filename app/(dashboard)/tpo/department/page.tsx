"use client";
import { Button } from "@/components/ui/button";
import { useSheet } from "@/hooks/use-sheet";
import { Plus } from "lucide-react";
import React from "react";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector"; 

const DepartmentPage = () => {
  const { onOpen } = useSheet();

  const { isLoading, error, data } = useQuery({
    queryKey: ["department"],
    queryFn: () => apiConnector("GET", "/getAllDepartment"),
  });

  return (
    <div className="w-full flex-col">
      <div className="flex w-full items-center justify-end my-2">
        <Button
          onClick={() => onOpen("addDepartment")}
          className="flex items-center justify-center"
        >
          <Plus className="size-4 mr-2" /> Add Department
        </Button>
      </div>
      <div className="my-3"><DataTable data={data || []} columns={columns} isLoading={isLoading}/></div>
    </div>
  );
};

export default DepartmentPage;
