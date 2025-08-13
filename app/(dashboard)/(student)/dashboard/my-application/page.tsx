"use client";
import { apiConnector } from "@/lib/apiConnector";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import JobCard from "./job-card";
import JobCardSkeleton from "../job/job-skeleton";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const MyApplicationPage = () => {
  const { data } = useQuery({
    queryFn: () => apiConnector("GET", "/student/getMyApplication"),
    queryKey: ["myapplication"],
  });

  if (!data) {
    return <JobCardSkeleton />;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
      {data.length > 0 ? (
        data?.map((job: any) => <JobCard job={job} key={job._id} />)
      ) : (
        <div className="text-center mt-4 col-span-2">
          <p className="text-center my-4">No Application Found !!!</p>
          <Link href={"/dashboard/job"}>
            <Button>
              Apply Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyApplicationPage;
