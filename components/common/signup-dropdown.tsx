import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Book, GraduationCap, LayoutDashboard, LogOut, User } from "lucide-react";
import Cookies from "js-cookie";
import { useProfile } from "@/hooks/use-profile";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
const SignUpDropDown = () => {
  const { user, logOut } = useProfile();
  const router = useRouter();

  const routeHandler = (value: string) => {
    router.push(value);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Register</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {/* <DropdownMenuLabel>Dashboard</DropdownMenuLabel> */}
        <DropdownMenuItem
          onClick={() => routeHandler("signup")} 
        >
          <Book className="mr-2" size={18} />
          Student
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => routeHandler("signup/alumni")}>
          <GraduationCap className="mr-2" size={18} />
          Alumni
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SignUpDropDown;
