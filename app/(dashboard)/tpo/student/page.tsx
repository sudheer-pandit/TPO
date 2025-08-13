"use client"
import { DataTable } from '@/components/data-table'
import React from 'react'
import { columns } from './columns'
import { useQuery } from '@tanstack/react-query';
import { apiConnector } from '@/lib/apiConnector';

const StudentPage = () => {

  const { isLoading, error, data} = useQuery({
    queryKey: ["student"],
    queryFn: () => apiConnector("GET", "/tpo/getAllApprovedStudent"),
  }); 

  return (
    <div>
      <div className="my-5">
        <DataTable downloadCSV={true} isLoading={isLoading} data={data || []} columns={columns} />
      </div>
    </div>
  )
}

export default StudentPage