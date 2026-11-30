import type { Metadata } from "next";
import { RecognitionMediaPage } from "@/components/recognition/RecognitionMediaPage";

export const metadata: Metadata = {
  title: "Recognition & Media — Souvagya Mohapatra",
  description:
    "Honours, industry recognition, and media coverage from more than three decades in hospitality and tourism.",
};

export default function RecognitionMedia() {
  return <RecognitionMediaPage />;
}