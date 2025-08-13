import "./globals.css";
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { NextUIProviders } from "@/providers/nextui-provider"; 
import QueryProvider from "@/providers/query-provider";
import NavbarComponent from "@/components/common/navbar";
import SheetProvider from "@/providers/sheet-provider";
import { useSidebarToggle } from "@/hooks/use-sidebar-toggler"; 
import { Sidebar } from "@/components/sidebar/sidebar";
import DeleteDialog from "@/components/delete-dialog";
import DialogProvider from "@/providers/dialog-provider";
import { Toaster } from "@/components/ui/sonner";
import MobileBottomBar from "@/components/common/mobile-bottom-bar";


const font = Open_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TPO-KEC",
  description: "",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={font.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <NextUIProviders>
            <QueryProvider>
              {children}
              <MobileBottomBar/>
              <SheetProvider/>
              <DialogProvider/>
              <Toaster richColors />
            </QueryProvider>
          </NextUIProviders>
        </ThemeProvider>
      </body>
    </html>

  );
}
