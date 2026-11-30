import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Souvagya Mohapatra",
  description:
    "Get in touch about hospitality leadership, collaboration, and new opportunities across South Asia.",
};

export default function Contact() {
  return <ContactPage />;
}