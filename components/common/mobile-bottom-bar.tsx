"use client";
import { studentOption } from "@/data/dashboard-options";
import { useProfile } from "@/hooks/use-profile";
import { Tags, User } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const MobileBottomBar = () => {
  const { user } = useProfile();
  const pathname = usePathname();
  const isActive = (path: string) => {
    return path === pathname;
  };
  return (
    user && user.accountType ==="Student" && (
      <div className="h-12 md:hidden w-full flex justify-evenly fixed bottom-0 bg-zinc-300 dark:bg-zinc-800">
        {studentOption.map(({ path, label, icon: Icon }) => (
          <Link
            key={path}
            className={cn("flex flex-col p-1 px-2 items-center border-t-2 border-transparent justify-center",isActive(path) && "border-black dark:border-white")}
            href={path}
          >
            <Icon size={18} />
            <p className="text-xs">{label}</p>
          </Link>
        ))}
      </div>
    )
  );
};

export default MobileBottomBar;
