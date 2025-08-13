"use client";
import { Button } from "@/components/ui/button";
import { useSheet } from "@/hooks/use-sheet";
import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import React from "react";
import { columns } from "./columns";
import { DataTable } from "./data-table";

const PlacementOfficer = () => {
  const { onOpen } = useSheet();

  const { isLoading, error, data } = useQuery({
    queryKey: ["tnpOfficer"],
    queryFn: () => apiConnector("GET", "/tpo/getAllTnPOfficers"),
  });
  return (
    <div>
      <div className="flex w-full items-center justify-end my-2">
        <Button
          onClick={() => onOpen("tnpOfficerCredentail")}
          className="flex items-center justify-center"
        >
          <Plus className="size-4 mr-2" /> Add Officer
        </Button>
      </div>
      <div className="my-5">
        <DataTable isLoading={isLoading} data={data || []} columns={columns} />
      </div>
    </div>
  );
};

export default PlacementOfficer;
