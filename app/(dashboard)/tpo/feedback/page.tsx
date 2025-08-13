"use client"
import { DataTable } from '@/components/data-table'
import { apiConnector } from '@/lib/apiConnector';
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { columns } from './columns';

const Feedback = () => {

    const { isLoading, error, data } = useQuery({
        queryKey: ["feedback"],
        queryFn: () => apiConnector("GET", "/tpo/getAllFeedback"),
      });
  return (
    <div>
        <DataTable columns={columns} data={data || []} isLoading={isLoading}/>
    </div>
  )
}

export default Feedback