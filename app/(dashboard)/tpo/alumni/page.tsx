"use client" 
import React, { useState } from 'react'
import { columns } from './columns'
import { useQuery } from '@tanstack/react-query';
import { apiConnector } from '@/lib/apiConnector';
import { DataTable } from './data-table';

const AlumniPage = () => {
  
  const [selectedValue, setSelectedValue] = useState("Pending Alumni");
  const { isLoading, error, data} = useQuery({
    queryKey: ["alumni",selectedValue],
    queryFn: () => apiConnector("GET", `/tpo/${selectedValue === "Pending Alumni" ? "getAllPendingAlumni" : "getAllApprovedAlumni"}`),
  }); 



  return (
    <div>
      <div className="my-5">
        <DataTable selectedValue={selectedValue} setSelectedValue={setSelectedValue} isLoading={isLoading} data={data || []} columns={columns} />
      </div>
    </div>
  )
}

export default AlumniPage