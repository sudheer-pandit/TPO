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
import { apiConnector } from "@/lib/apiConnector";
import { formatDate } from "@/lib/formatDate";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Calendar, IndianRupee } from "lucide-react";
import Link from "next/link";
import React from "react";

const JobCard = ({ job }: any) => {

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
              {job?.package || "Not Disclosed"} LPA
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Last Date</p>
            {/* {job?.lastDate && ( */}
              <p className="flex gap-2 items-center">
                <Calendar className="h-4 w-4" /> {formatDate(job?.lastDate) || "Not Available"}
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

      <CardFooter className="justify-end w-full gap-3">
        <Link href={`job/${job._id}`}>
          <Button variant={"secondary"} className="gap-2 text-primary">
            View Details <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        {/* {job?.applicants?.includes(user._id) ? (
        <Button disabled={true}> Applied </Button>
      ) : (
        <LoaderButton isSubmitting={apply?.isPending} onClick={applyHandler}>
          Apply
        </LoaderButton>
      )} */}
      </CardFooter>
    </Card>
  );
};

export default JobCard;
