"use client";
import React, { ReactElement, useCallback, useEffect } from "react";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@nextui-org/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Cookies from "js-cookie";
import UserDropDown from "./user-dropdown";
import { useProfile } from "@/hooks/use-profile";
import { adminTPOMenu, recruiterOption, studentOption } from "@/data/dashboard-options";
import { navbarOptions } from "@/data/navbar-options";
import SignUpDropDown from "./signup-dropdown";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { apiConnector } from "@/lib/apiConnector";
const NavbarComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const { user, setUser } = useProfile();
  const token = Cookies.get("token");
  const accountType = Cookies.get("accountType");
  const { data } = useQuery({
    queryFn: () => apiConnector("GET", "/auth/validateToken"),
    enabled : !!token,
    queryKey: ["validateToken",user], 
  });

  useEffect(() => {
    if (data) {
      setUser(data);
    }
  }, [data,setUser]);


  let menuOption;
  if (accountType === "AdminTPO") {
    menuOption = [...navbarOptions,...adminTPOMenu];
  } else if (accountType === "Student") {
    menuOption = [...navbarOptions,...studentOption];
  }else if (accountType === "Recruiter") {
    menuOption = [...navbarOptions,...recruiterOption];
  }

  return (
    <Navbar
      maxWidth="xl"
      isMenuOpen={isMenuOpen}
      className="border-b z-[10000]"
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden"
        />
        <NavbarBrand>
          <Link href={"/"} className="flex bg-white rounded-full items-center">
            <Image
              alt="Logo"
              src="/college_logo.png"
              width={45}
              height={45}
              className="cursor-pointer"
            />
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden md:flex gap-10" justify="center">
        {navbarOptions.map((option) => (
          <NavbarItem key={option.path} isActive>
            <Link href={option.path} className="">
              {option.label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end" className="flex items-center">
        <ModeToggle />
        {user ? (
          <UserDropDown />
        ) : (
          <>
            <NavbarItem>
              {/* <Link href="/signup">
                <Button className="hidden lg:flex">Sign Up</Button>
              </Link> */}
              <SignUpDropDown />
            </NavbarItem>
            <NavbarItem className="">
              <Link href="/login" className="">
                <Button variant="outline">Log In</Button>
              </Link>
            </NavbarItem>
          </>
        )}
      </NavbarContent>

      <NavbarMenu>
        {menuOption?.map(({ label, path, icon: Icon }, index) => (
          <NavbarMenuItem onClick={() => setIsMenuOpen(false)} key={`${index}`}>
            <Link
              className="flex items-center text-gray-400 hover:text-gray-200 py-2 px-4 transition-colors duration-300"
              href={path}
            >
              {Icon && <Icon className="mr-4" size={18} />}
              {label}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default NavbarComponent;
