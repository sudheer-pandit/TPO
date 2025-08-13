import LoaderButton from "@/components/custom/loader-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useProfile } from "@/hooks/use-profile";
import { apiConnector } from "@/lib/apiConnector";
import { formatDate } from "@/lib/formatDate";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRightSquare,
  Calendar,
  IndianRupee,
  SquareArrowOutUpRight,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const JobCard = ({ job }: any) => {
  const { user } = useProfile();
  const queryClient = useQueryClient();

  const apply = useMutation({
    mutationFn: () =>
      apiConnector("PATCH", "/job/applyJob", { jobId: job._id }),
    onSuccess: () => {
      job?.applicants?.push(user._id);
      queryClient.invalidateQueries({ queryKey: ["myapplication"] });
    },
  });

  const applyHandler = () => {
    apply.mutate();
  };
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{job?.company?.companyName}</CardTitle>
          {job?.placementDrive && (
            <Badge variant={"primary"}>Placement Drive</Badge>
          )}
        </div>
        <CardDescription>{job.title}s</CardDescription>
        {/* <div className="absolute top-2 right-2"> */}

        {/* </div> */}
      </CardHeader>
      <CardContent className="flex sm:flex-row flex-col justify-between gap-3">
        <div className="space-y-2">
          <div>
            <p className="text-muted-foreground">Package Offered</p>
            <p className="flex gap-2 items-center">
              <IndianRupee className="h-4 w-4" />{" "}
              {job?.package ? `${job.package} LPA` : "Not Disclosed"}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Last Date</p>
            {/* {job?.lastDate && ( */}
            <p className="flex gap-2 items-center">
              <Calendar className="h-4 w-4" />{" "}
              {formatDate(job?.lastDate) || "Not Available"}
            </p>
            {/* )} */}
          </div>
        </div>
        <ul className="list-disc">
          {job.branch.map((item: any) => (
            <li key={item._id}>{item?.departmentName}</li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="justify-end items-center w-full gap-3">
        <Link href={`job/${job._id}`}>
          <Button variant={"secondary"} className="gap-2 text-primary">
            View Details <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        {job?.applicants?.includes(user?._id) ? (
          <Button disabled={true}> Applied </Button>
        ) : job?.placementDrive ? (
          <LoaderButton isSubmitting={apply?.isPending} onClick={applyHandler}>
            Apply
          </LoaderButton>
        ) : (
          <Link target="_blank" href={job?.applyLink}>
            <Button className="flex gap-2">
              Apply <SquareArrowOutUpRight className="w-4 h-4" />{" "}
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
};

export default JobCard;
