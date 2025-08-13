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

const ProfileSkeleton = () => {
  return (
    <div>
         {/* <Card className="w-full">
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
      </Card> */}
    </div>
  )
}

export default ProfileSkeleton