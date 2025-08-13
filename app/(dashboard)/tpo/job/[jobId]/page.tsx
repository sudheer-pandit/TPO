"use client";
import { DataTable } from "@/components/data-table";
import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { columns } from "./columns";
import { useParams } from "next/navigation";

import { ApplicantChart } from "./applicant-chart";
import JobDetailCard from "./job-detail-card";
import { Button } from "@/components/ui/button";
import { TextSelect, UsersRound } from "lucide-react";
import ManageResult from "./manage-result";

const JobApplicantPage = () => {
  const { jobId } = useParams();
  const [viewResult, setViewResult] = useState(false);

  const {
    isLoading,
    error,
    data: jobStats,
  } = useQuery({
    queryKey: ["applicant", jobId],
    queryFn: () => apiConnector("GET", `/job/getAllJobApplicant/${jobId}`),
    enabled: !!jobId,
  });

  const data = jobStats?.job;
  const stats = jobStats?.statistics;
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <JobDetailCard data={data} />
          <Button
            onClick={() => setViewResult((prev) => !prev)}
            variant={"secondary"}
            className="w-full flex items-center gap-5 mt-10"
          >
            {viewResult ? (
              <>
                <UsersRound className="w-4 h-4" />
                Applicants
              </>
            ) : (
              <>
                <TextSelect className="w-4 h-4" />
                Result
              </>
            )}
          </Button>
        </div>
        <ApplicantChart data={stats} />
      </div>
      {viewResult ? (
        <ManageResult/>
      ) : (
        <DataTable
          columns={columns}
          data={data?.applicants || []}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default JobApplicantPage;
