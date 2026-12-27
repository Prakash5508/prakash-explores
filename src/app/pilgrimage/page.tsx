import type { Metadata } from "next";
import Pilgrimage from "@/components/Pilgrimage";
import { readSiteContent } from "@/lib/site-content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pilgrimage",
  description: "Follow Prakash's personal pilgrimage journeys.",
};

export default async function PilgrimagePage() {
  const content = await readSiteContent();
  return (
    <main>
      <Pilgrimage pilgrimageProgress={content.pilgrimage} intro={content.pilgrimageIntro} />
    </main>
  );
}
