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
  GraduationCap,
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
    queryFn: () => apiConnector("GET", "/tnpOfficer/getMyProfile"),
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
          <CardTitle className="text-3xl">{data?.name}</CardTitle>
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
              <div className="flex flex-wrap gap-2 items-center">
                <span className="flex  gap-2 items-center">
                  {" "}
                  <Book className="w-4 h-4" /> Department :
                </span>
                <span className="text-foreground flex-1">
                  {" "}
                  {data?.tpoDetails?.department?.departmentName}
                </span>
              </div>
            </div>
          </CardDescription>
        </CardHeader>
        {/* <CardContent className="flex flex-col md:flex-row justify-between"></CardContent> */}
        <CardFooter className="flex flex-col sm:flex-row gap-2 items-start justify-between">
          <div>
            <span>Account Status : </span>
            {data?.approved ? (
              <Badge variant={"primary"}>Approved</Badge>
            ) : (
              <Badge
                variant={"primary"}
                className="bg-rose-500/10 text-rose-500"
              >
                Pending
              </Badge>
            )}
          </div>
          <div className="flex gap-2 text-muted-foreground">
            <GraduationCap /> <span>Training and Placement Officer</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ProfilePage;
