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
import { Skeleton } from "@/components/ui/skeleton";
import { useProfile } from "@/hooks/use-profile";
import { apiConnector } from "@/lib/apiConnector";
import { formatDate } from "@/lib/formatDate";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRightSquare,
  Calendar,
  IndianRupee,
  SquareArrowOutUpRight,
} from "lucide-react";

const JobCardSkeleton = ({ application = false }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <JobCard application={application} key={i} />
      ))}
    </div>
  );
};

export default JobCardSkeleton;

const JobCard = ({ application }: { application: boolean }) => {
  const job = {};
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>
            <Skeleton className="w-40 h-8" />
          </CardTitle>

          {/* <Badge variant={"outline"}> */}
          {/* </Badge> */}
          <Skeleton className="w-28 h-5" />
        </div>
        <CardDescription>
          <Skeleton className="w-64 h-4" />
        </CardDescription>
        {/* <div className="absolute top-2 right-2"> */}

        {/* </div> */}
      </CardHeader>
      <CardContent className="flex sm:flex-row flex-col justify-between gap-3">
        <div className="space-y-2">
          <div>
            <p className="text-muted-foreground">Package Offered</p>
            <p className="flex gap-2 items-center">
              <IndianRupee className="h-4 w-4" />{" "}
              <Skeleton className="w-20 h-5" />
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Last Date</p>
            {/* {job?.lastDate && ( */}
            <p className="flex gap-2 items-center">
              <Calendar className="h-4 w-4" /> <Skeleton className="w-20 h-5" />
            </p>
            {/* )} */}
          </div>
        </div>
        {/* <ul className="list-disc">
          {job.branch.map((item: any) => (
            <li key={item._id}>{item?.departmentName}</li>
          ))}
        </ul> */}
        <div className="space-y-2">
          <Skeleton className="w-24 h-5" />
          <Skeleton className="w-32 h-5" />
        </div>
      </CardContent>

      <CardFooter className="justify-end items-center w-full gap-3">
        {/* <Link href={`job/${job._id}`}>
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
        )} */}

        {!application && <Skeleton className="w-32 h-10" />}
        <Skeleton className="w-24 h-10" />
      </CardFooter>
    </Card>
  );
};
