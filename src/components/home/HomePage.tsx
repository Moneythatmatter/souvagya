import { GallerySection } from "./GallerySection";
import { HeroSection } from "./HeroSection";
import { JourneyContinuesSection } from "./JourneyContinuesSection";
import { JourneySection } from "./JourneySection";
import { PresentChapterSection } from "./PresentChapterSection";
import { MyStorySection } from "./MyStorySection";
import { Navbar } from "./Navbar";

export function HomePage() {
  return (
    <div id="home" className="overflow-x-hidden bg-white text-[#222]">
      <Navbar />

      <main>
        <HeroSection />

        <MyStorySection />

        <JourneySection />

        <PresentChapterSection />

        <GallerySection />

        <JourneyContinuesSection />
      </main>
    </div>
  );
}