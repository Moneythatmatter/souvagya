import { GallerySection } from "./GallerySection";
import { HeroSection } from "./HeroSection";
import { JourneyContinuesSection } from "./JourneyContinuesSection";
import { JourneySection } from "./JourneySection";
import { PresentChapterSection } from "./PresentChapterSection";
import { MyStorySection } from "./MyStorySection";
import { Navbar } from "./Navbar";

export function HomePage() {
  return (
    <div id="home" className="relative overflow-x-hidden bg-[#FBF3EC] text-[#222]">
      <Navbar
        className="absolute inset-x-0 top-0"
        backgroundClassName="bg-transparent"
      />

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