"use client";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { useSheet } from "@/hooks/use-sheet";
import { Plus } from "lucide-react";
import React from "react";
import { columns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";

const PlacementPage = () => {
  const { onOpen } = useSheet();
  const { isLoading, error, data} = useQuery({
    queryKey: ["placement"],
    queryFn: () => apiConnector("GET", "/tpo/getAllPlacement"),
  }); 
  return (
    <div className="w-full flex-col">
      <div className="flex w-full items-center justify-end my-2">
        <Button
          onClick={() => onOpen("addPlacement")}
          className="flex items-center justify-center"
        >
          <Plus className="size-4 mr-2" /> Add Placement
        </Button>
      </div>
      <div className="my-5">
        <DataTable isLoading={isLoading} data={data || []} columns={columns} />
      </div>
    </div>
  );
};

export default PlacementPage;
