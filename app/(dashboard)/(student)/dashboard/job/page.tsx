"use client";
import JobCard from "./job-card";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import JobCardSkeleton from "./job-skeleton";
import { RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProfile } from "@/hooks/use-profile";
import AccountPendingCard from "@/components/common/account-pending-card";

const JobPage = () => {
  const queryClient = useQueryClient();
  const { user } = useProfile();

  const { data, isFetching } = useQuery({
    queryFn: () => apiConnector("GET", "/student/getStudentJobs"),
    queryKey: ["myjob"],
  });

  if (user && !user?.approved) {
    return <AccountPendingCard />;
  }

  if(!data){
    return <JobCardSkeleton/>
  }

  return (
    <>
      <div className="flex my-1 items-center justify-end">
        <button
          onClick={() => queryClient.invalidateQueries({ queryKey: ["myjob"] })}
          className="flex items-center justify-center gap-2 text-primary"
        >
          {" "}
          <RefreshCcw
            className={cn("w-4 h-4", isFetching && "animate-spin")}
          />{" "}
          Refresh
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {data?.length > 0 ? (
          data?.map((job: any) => <JobCard job={job} key={job._id} />)
        ) : (
          <div className="flex flex-col justify-center items-center space-y-1 mt-8 col-span-2">
            <h6 className="text-2xl">No Jobs Available</h6>
            <p className="text-muted-foreground">
              Currently, no jobs are posted. Please check back later for
              updates.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default JobPage;
