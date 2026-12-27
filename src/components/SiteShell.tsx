"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import type { SiteContent } from "@/lib/site-content";

export default function SiteShell({
  children,
  instagramProfile,
}: {
  children: ReactNode;
  instagramProfile: SiteContent["instagramProfile"];
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar instagramProfile={instagramProfile} />}
      {children}
      {!isAdminRoute && <Footer instagramProfile={instagramProfile} />}
    </>
  );
}
