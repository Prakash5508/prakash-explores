import Destinations from "@/components/Destinations";
import Hero from "@/components/Hero";
import MyStory from "@/components/MyStory";
import PhotoJournal from "@/components/PhotoJournal";

export default function Home() {
  return (
    <main>
      <Hero />
      <MyStory />
      <Destinations />
      <PhotoJournal />
    </main>
  );
}
