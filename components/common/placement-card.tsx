import React from "react";
import Image from "next/image";
import { CardBody, CardContainer, CardItem } from "@/components/custom/3d-card";
import { Badge } from "../ui/badge";

const PlacementCard = ({ placement }: any) => {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.2] dark:bg-[#1b1c1e6f] dark:hover:bg-black dark:border-white/[0.2] border-black/[0.1] w-[180px] sm:w-[250px] min-h-[420px] h-fit rounded-xl p-4 border">
        <CardItem translateZ="100" rotateX={-2} rotateZ={0} className="w-full">
          <Image
            loading="lazy"
            src={placement.image || ""}
            height="1000"
            width="1000"
            className="h-60 w-full object-cover rounded-md group-hover/card:shadow-xl"
            alt="thumbnail"
          />
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-lg text-center w-full font-bold mt-2"
        >
          <p>{placement.name} </p>
          <p className="text-neutral-600 text-center dark:text-neutral-300 font-light w-full text-xs">
            {placement.regNo}
          </p>
          <p className="text-neutral-600 text-center dark:text-neutral-300 font-light w-full text-xs">
            {placement.branch}
          </p>
        </CardItem>
        {/* <CardItem
        as="p"
        translateZ="60"
        className="text-neutral-500 text-center w-full text-xs"
      >
       {placement.branch}
      </CardItem> */}
       <CardItem translateZ={10} translateX={-10} className="ml-5 mt-4 w-full">
         <ul className="list-disc space-y-1">
       {placement.placementDetails.map((item: any) => (
       <li key={item._id} className="space-x-2">
        <span className="inline">{item.company}</span> {/* Add inline here */}
        <span className="inline">{item.designation}</span> {/* Add inline here */}
        {item?.package && (
          <Badge variant="primary">{item.package} LPA</Badge>
        )}
      </li>
    ))}
  </ul>
</CardItem>
      </CardBody>
    </CardContainer>
  );
};

export default PlacementCard;
