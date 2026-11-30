import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About — Souvagya Mohapatra",
  description:
    "Behind the title: a hospitality career from The Oberoi Group and MAYFAIR to Atmosphere Core across South Asia.",
};

export default function About() {
  return <AboutPage />;
}