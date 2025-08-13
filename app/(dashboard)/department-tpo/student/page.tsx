"use client"
import { DataTable } from "@/components/data-table";
import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { columns } from "./columns";

const Page = () => {
  const { isLoading, error, data } = useQuery({
    queryKey: ["student"],
    queryFn: () => apiConnector("GET", "/tnpOfficer/getBranchWiseApprovedStudent"),
  });
  return (
    <div>
      <div className="my-5">
        <DataTable downloadCSV={true} isLoading={isLoading} data={data || []} columns={columns} />
      </div>
    </div>
  );
};

export default Page;
