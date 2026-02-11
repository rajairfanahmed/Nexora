import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Preloader } from "@/components/ui/preloader";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexora | The Future of Monitoring",
  description: "Next Gen Platform for Creators and Subscribers. Monitor, Manage, Monetize.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(manrope.className, "bg-background text-foreground antialiased min-h-screen selection:bg-blue-500/30 selection:text-white")}>
        <div className="bg-noise" />
        <SmoothScroll>
          <TooltipProvider>
              <Preloader />
              {children}
              <Toaster />
          </TooltipProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
