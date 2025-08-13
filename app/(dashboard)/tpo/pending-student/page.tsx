"use client"

import { DataTable } from '@/components/data-table'
import React from 'react'
import { columns } from './columns'
import { useQuery } from '@tanstack/react-query';
import { apiConnector } from '@/lib/apiConnector';

const PendingStudentPage = () => {
    const { isLoading, error, data} = useQuery({
        queryKey: ["pendingstudent"],
        queryFn: () => apiConnector("GET", "/tpo/getAllPendingStudent"),
      }); 
  return (
    <div>
        <div className="my-5">
        <DataTable isLoading={isLoading} data={data || []} columns={columns} />
      </div>
    </div>
  )
}

export default PendingStudentPage