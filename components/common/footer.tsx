import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className="dark:bg-neutral-900 overflow-hidden bg-primary/10">
      <div className="w-11/12 mx-auto p-3 text-center gap-10 flex lg:flex-row flex-col justify-between items-start">
        <div className="flex flex-col items-center justify-center">
          <div className="flex bg-white w-fit rounded-full items-center justify-center">
            <Image
              alt="Logo"
              src="/college_logo.png"
              width={105}
              height={105}
              className="cursor-pointer"
            />
          </div>{" "}
          <p className="font-semibold text-lg">
            Katihar Engineering College,Katihar
          </p>
        </div>
        <div className="flex flex-col gap-3 items-start">
          <Link href={"http://keck.ac.in/"} target="_blank">
            About College
          </Link>
          <Link href={"/placements"}>About Placement</Link>
          <Link href={"/placements"}>About TPO</Link>
        </div>
        <div className="w-fit">
          <iframe
            className="md:max-w-[500px] max-w-[300px] max-h-[500px] rounded-lg"
            title="Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.068905329428!2d87.53685667409539!3d25.56937421652798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39faaa69a3dfa627%3A0x1199a7446d2476a5!2sKatihar%20Engineering%20College%2C%20Katihar!5e0!3m2!1sen!2sin!4v1721980336645!5m2!1sen!2sin"
          ></iframe>
        </div>
      </div>
      <div className="py-2.5 dark:bg-neutral-800 bg-primary/20">
        <div className="max-w-[1080px] w-11/12 items-center gap-2 justify-between flex flex-col mx-auto">
          <p className="text-muted-foreground">Copyright &copy; 2024</p>
          <Link href={"/developer"} className="text-sm font-medium">
            Designed and Developed by the{" "}
            <span className="text-blue-800">CSE Dept., Batch 20-24.</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
