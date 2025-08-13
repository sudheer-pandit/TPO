import React from "react";
import TPOCard from "./tpo-card";
import { Separator } from "@/components/ui/separator";

const tpoDetails = [
  {
    name: "Dr. Dharmveer Kumar Yadav",
    phone: "8757760847",
    email: "tpo@keck.ac.in",
    imageUrl: "/tpo.jpeg",
  },
];

const TPOSection = () => {
  return (
    <div className="dark:bg-grid-small-white/[0.2] bg-grid-small-black/[0.2] py-8">
      <div className="w-fit mx-auto space-y-2">
        <h3 className="text-center text-3xl md:text-5xl">
          Training and Placement Officer
        </h3>
        <Separator className="bg-primary/50 h-0.5 w-11/12 mx-auto" />
      </div>

    <>
      {tpoDetails &&
        tpoDetails.map((tpo) => (
      <TPOCard  key={tpo.phone} tpo={tpo}/>
        ))}
    </>
    </div>
  );
};

export default TPOSection;
