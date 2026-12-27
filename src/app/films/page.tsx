import type { Metadata } from "next";
import Reels from "@/components/Reels";
import { readSiteContent } from "@/lib/site-content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Films",
  description: "Short films and travel moments from Prakash's journeys.",
};

export default async function FilmsPage() {
  const content = await readSiteContent();
  return (
    <main>
      <Reels reels={content.reels} instagramProfile={content.instagramProfile} />
    </main>
  );
}
