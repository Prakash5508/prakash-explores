import type { Metadata } from "next";
import Destinations from "@/components/Destinations";
import PhotoJournal from "@/components/PhotoJournal";
import { readSiteContent } from "@/lib/site-content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore places and photographs from Prakash's travels.",
};

export default async function DestinationsPage() {
  const content = await readSiteContent();
  return (
    <main>
      <Destinations destinations={content.destinations} />
      <PhotoJournal photos={content.gallery} />
    </main>
  );
}
