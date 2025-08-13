"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Mail,
  Book,
  Building2,
  Phone,
  Calendar,
  Tags,
  ShipWheel,
  Link,
  SquareArrowOutUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSheet } from "@/hooks/use-sheet";
import { useQuery } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import { Badge } from "@/components/ui/badge";
import Loader from "@/components/custom/loader";

const ProfilePage = () => {
  const { onOpen } = useSheet();
  const studentProfile = {
    name: "John Doe",
    email: "john.doe@example.com",
    password: "********",
    branch: "Computer Science",
    regNo: "21105129048",
    marks10th: "95%",
    marks12th: "92%",
    currCGPA: "8.5",
    resumeLink: "http://example.com/resume.pdf",
    session: "2020-2024",
    degree: "B.Tech",
  };

  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: () => apiConnector("GET", "/student/getMyProfile"),
  });
  if (isLoading) {
    return <Loader />;
  }
  return (
    <div className="">
      {/* <Button
        onClick={() => onOpen("editProfile", { profile: studentProfile })}
      >
        Edit Detail
      </Button> */}
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle>{data?.name}</CardTitle>
          <CardDescription className="flex flex-wrap gap-2 justify-between">
            <div className="space-y-2">
              <div className="flex gap-2 items-center">
                <Mail className="w-4 h-4" />
                <p>{data?.email}</p>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="w-4 h-4" />
                <p>{data?.contactNo || "---"}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex gap-2 items-center">
                <Book className="w-4 h-4" /> Branch :
                <p className="text-foreground">
                  {" "}
                  {data?.student?.branch?.departmentName}
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <ShipWheel className="w-4 h-4" /> Registration No :
                <p className="text-foreground"> {data?.student?.regNo}</p>
              </div>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row justify-between">
          <div className="flex gap-2 items-center">
            <Book className="w-4 h-4" />
            <p>{data?.student?.degree}</p>
          </div>
          <div className="flex gap-2 items-center">
            <Calendar className="w-4 h-4" /> Session :
            <p>{data?.student?.session}</p>
          </div>
          <div className="flex gap-2 items-center">
            <Tags className="w-4 h-4" /> 10th :
            <p>{data?.student?.marks10th}%</p>
          </div>
          <div className="flex gap-2 items-center">
            <Book className="w-4 h-4" /> 12th :
            <p>{data?.student?.marks12th}%</p>
          </div>
          <div className="flex gap-2 items-center">
            <Book className="w-4 h-4" /> Curr CGPA :
            <p>{data?.student?.currCGPA} CGPA</p>
          </div>
          <div className="flex gap-2 items-center">
            <Link className="w-4 h-4" />
            <a
              className="text-blue-500 flex gap-2 items-center"
              target="_blank"
              href={data?.student?.resumeLink}
            >
              Resume <SquareArrowOutUpRight className="w-4 h-4" />{" "}
            </a>
          </div>
        </CardContent>
        <CardFooter className="flex gap-x-2 items-center">
          <span>Account Status : </span>
          {data?.approved ? (
            <Badge variant={"primary"}>Approved</Badge>
          ) : (
            <Badge variant={"primary"} className="bg-rose-500/10 text-rose-500">
              Pending
            </Badge>
          )}
        </CardFooter>
      </Card>

      <Card className="mt-10 border-none">
        <CardHeader>
          <h5 className="text-xl font-semibold text-primary">Your Placement</h5>
        </CardHeader>
        <CardContent>
          {data?.student?.placements?.placementDetails?.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-3">
              {data?.student?.placements?.placementDetails?.map(
                (placement: any) => (
                  <Card key={placement._id} className="">
                    <CardHeader>
                      <div className="flex justify-between">
                        <CardTitle>{placement.company?.companyName}</CardTitle>
                        <Badge variant="primary">
                          {placement.package
                            ? `${placement.package} LPA`
                            : "Not Available"}
                        </Badge>
                      </div>
                      <CardDescription>
                        <p>{placement.designation}</p>{" "}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                )
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">
              Currently You are not placed in any company !!!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
