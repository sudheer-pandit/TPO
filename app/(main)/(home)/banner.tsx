"use client";
import Image from "next/image";
import React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useQuery } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
import Loader from "@/components/custom/loader";

const Banner = () => {
  const { data: allBanners } = useQuery({
    queryKey: ["banner"],
    queryFn: () => apiConnector("GET", `/tpo/getAllBanners`),
  });

  return (
    <div>
      <Carousel
        className="w-full relative"
        opts={{
          loop: true,
        }}
        plugins={[
          (Autoplay as unknown as any)({
            delay: 2000,
          }),
        ]}
      >
        <CarouselContent>
          {allBanners ? (
            allBanners?.map((banner: { image: string; _id: string }) => (
              <CarouselItem key={banner._id}>
                <div className="">
                  <img alt="banner" src={banner?.image} />
                </div>
              </CarouselItem>
            ))
          ) : (
            <CarouselItem>
              <div className="aspect-video h-[300px] flex items-center justify-center w-full">
                <Loader/>
              </div>
            </CarouselItem>
          )}
        </CarouselContent>
        <CarouselPrevious className="absolute top-[50%] translate-y-[-50%] left-0" />
        <CarouselNext className="absolute top-[50%] translate-y-[-50%] right-0" />
      </Carousel>
    </div>
  );
};

export default Banner;
