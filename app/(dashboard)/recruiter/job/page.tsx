"use client" 
import { Button } from '@/components/ui/button'
import { useSheet } from '@/hooks/use-sheet'
import { apiConnector } from '@/lib/apiConnector';
import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import React from 'react'
import { columns } from './columns';
import { DataTable } from './data-table';

const JobPage = () => {
    const {onOpen} = useSheet();

    const {
      isLoading,
      error,
      data,
    } = useQuery({
      queryKey: ["job"],
      queryFn: () => apiConnector("GET", "/recruiter/getRecruiterJob"),
    });
  return (
    <div className="w-full flex-col">
      <div className="flex w-full items-center justify-end my-2">
        <Button
          onClick={() => onOpen("postRecruiterJob")}
          className="flex items-center justify-center"
        >
          <Plus className="size-4 mr-2" />Post Job
        </Button>
      </div>
      <div className="my-5">{<DataTable data={data || []} isLoading={isLoading} columns={columns}/>}</div>
    </div>
  )
}

export default JobPage