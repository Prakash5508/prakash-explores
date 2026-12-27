import Destinations from "@/components/Destinations";
import Hero from "@/components/Hero";
import MyStory from "@/components/MyStory";
import PhotoJournal from "@/components/PhotoJournal";
import Pilgrimage from "@/components/Pilgrimage";
import Reels from "@/components/Reels";
import TravelStories from "@/components/TravelStories";
import { readSiteContent } from "@/lib/site-content-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await readSiteContent();

  return (
    <main>
      <Hero content={content.hero} />
      <MyStory content={content.about} />
      <Destinations destinations={content.destinations} />
      <PhotoJournal photos={content.gallery} />
      <Reels reels={content.reels} instagramProfile={content.instagramProfile} />
      <Pilgrimage pilgrimageProgress={content.pilgrimage} intro={content.pilgrimageIntro} />
      <TravelStories stories={content.stories} intro={content.storiesIntro} />
    </main>
  );
}
