import type { Metadata } from "next";
import { LeadershipPage } from "@/components/leadership/LeadershipPage";

export const metadata: Metadata = {
  title: "Leadership — Souvagya Mohapatra",
  description:
    "Hospitality leadership across India, Nepal, Bhutan, and Sri Lanka — shaping destinations, industry representation, and tourism development.",
};

export default function Leadership() {
  return <LeadershipPage />;
}