"use client";

import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/use-sidebar";
import { Sidebar } from "@/components/sidebar/sidebar";
import { useSidebarToggle } from "@/hooks/use-sidebar-toggler";
import Breadcrumbs from "@/components/breadcrumb";
import NavbarComponent from "@/components/common/navbar";
import { motion } from "framer-motion";
import Template from "./template";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sidebar = useSidebar(useSidebarToggle, (state) => state);

  return (
    <>
      <Sidebar />

      <main
        className={cn(
          "min-h-[calc(100vh_-_56px)] bg-zinc-200/70 dark:bg-zinc-900 transition-[margin-left]  ease-in-out duration-300",
          sidebar?.isOpen === false ? "lg:ml-[90px]" : "lg:ml-72"
        )}
      >
        <NavbarComponent />
        <div className="py-4 px-3 lg:px-6">
          <Breadcrumbs />
          <div className="my-4 bg-background min-h-[calc(100vh_-_140px)] rounded-lg p-3">
              {children}
 
          </div>
        </div>
      </main>
      <footer
        className={cn(
          "transition-[margin-left] ease-in-out duration-300",
          sidebar?.isOpen === false ? "lg:ml-[90px]" : "lg:ml-72"
        )}
      ></footer>
    </>
  );
}
