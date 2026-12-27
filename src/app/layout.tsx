import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import SiteShell from "@/components/SiteShell";
import { readSiteContent } from "@/lib/site-content-store";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prakash Explores",
    template: "%s | Prakash Explores",
  },
  description:
    "Travel stories, cinematic journeys, photography and spiritual adventures by Prakash.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await readSiteContent();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <MotionConfig reducedMotion="user">
          <SiteShell instagramProfile={content.instagramProfile}>{children}</SiteShell>
        </MotionConfig>
      </body>
    </html>
  );
}
