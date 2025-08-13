"use client";
import React from "react";
import { TracingBeam } from "@/components/custom/tracing-beam";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import calsans from "./fonts";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

export function About() {
  return (
    <TracingBeam className="px-6">
      <div className="max-w-2xl mx-auto antialiased pt-4 relative">
        {dummyContent.map((item, index) => (
          <Card key={`content-${index}`} className="mb-10">
            <CardHeader>
              <h2 className="bg-black text-white rounded-full text-sm w-fit px-4 py-1 mb-4">
                {item.badge}
              </h2>
              <CardTitle className={twMerge(calsans.className, "text-xl mb-4")}>
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm prose prose-sm dark:prose-invert">
              {item?.image && (
                <Image
                  src={item.image}
                  alt="blog thumbnail"
                  height="1000"
                  width="1000"
                  className="rounded-lg mb-10 object-cover"
                />
              )}
              <CardDescription>{item.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Link href="/moredetails">
                <Button className="mt-4">Read More</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </TracingBeam>
  );
}

const dummyContent = [
  {
    title: "Katihar engineering college",
    description: (
      <>
        <p>
          Katihar Engineering College (KEC), located in Katihar, Bihar, is a
          prominent engineering institution established by the Government of
          Bihar. It aims to provide quality technical education and produce
          skilled engineers who can contribute to the technological and
          socio-economic development of the region and the country.
        </p>
        <p className="">
          Courses Offered: KEC offers undergraduate programs in various
          engineering disciplines, such as:
          <ul className="list-disc">
            <li>Civil Engineering</li>
            <li>Mechanical Engineering</li>
            <li>Electrical Engineering </li>
            <li>Electronics and Communication Engineering</li>
            <li>Computer Science and Engineering</li>
          </ul>
        </p>
      </>
    ),
    badge: "About us",
    image: "/college.jpg",
  },
];
