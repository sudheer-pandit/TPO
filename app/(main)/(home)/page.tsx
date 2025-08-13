import React from "react";
import HeroSection from "./hero-section";
import PlacementCard from "@/components/common/placement-card";
import AboutCollege from "./about-college";
import Banner from "./banner";
import TPOSection from "./tpo-section";
import TpoCoordinator from "./tpocoordinator";

export default function Home() {
  return (
    <>
      <Banner />
      {/* <HeroSection/> */}
{/*       <TPOSection/> */}
      {/* <AboutCollege /> */}
       <TpoCoordinator/>
    </>
  );
}
