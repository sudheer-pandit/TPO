import { TypewriterEffect } from "@/components/custom/typewriter-effect";
import { SparklesCore } from "@/components/ui/sparkles";
import PlacementCard from "@/components/common/placement-card";
import { About } from "./about";

const HeroSection = () => {

    const words = [
        {
          text: "TRAINING",
        },
        {
          text: "AND",
        },
        {
          text: "PLACEMENT",
        },
        {
          text: "CELL",
          className: "text-blue-500 dark:text-red-500",
        },
      ];
    
       
  
  return (
    <div className="min-h-[calc(100vh_-_60px)] w-full dark:bg-black bg-white  dark:bg-grid-white/[0.2] bg-grid-black/[0.2] relative flex justify-center">
    <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]">
      <SparklesCore
        id="tsparticlesfullpage"
        background="transparent"
        minSize={0.6}
        maxSize={1.4}
        particleDensity={100}
        className="w-full h-full"
        particleColor="#FFFFFF"
      />
    </div>
    <main className="flex min-h-full flex-col items-center pt-16">
      <div className="font-bold">
        <TypewriterEffect words={words} /> 
      </div>
      <p className="mt-2 font-semibold text-base sm:text-lg md:text-2xl">Katihar Engineering College, Katihar</p>
      {/* <PlacementCard/> */}
      {/* <About/> */}
    </main>
  </div>
  )
}

export default HeroSection