import type { Metadata } from "next";
import MyStory from "@/components/MyStory";
import TravelStories from "@/components/TravelStories";
import { readSiteContent } from "@/lib/site-content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Journey",
  description: "The journeys and personal travel stories of Prakash.",
};

export default async function MyJourneyPage() {
  const content = await readSiteContent();
  return (
    <main>
      <MyStory content={content.about} />
      <TravelStories stories={content.stories} intro={content.storiesIntro} />
    </main>
  );
}
