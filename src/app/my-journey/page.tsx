import type { Metadata } from "next";
import { JourneyPage } from "@/components/journey/JourneyPage";

export const metadata: Metadata = {
  title: "My Journey — Souvagya Mohapatra",
  description:
    "Chapter by chapter: from The Oberoi Group and MAYFAIR to regional leadership across South Asia and a doctorate in hospitality.",
};

export default function MyJourney() {
  return <JourneyPage />;
}