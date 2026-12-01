import type { Metadata } from "next";
import { BlogsPage } from "@/components/blogs/BlogsPage";

export const metadata: Metadata = {
  title: "Blogs — Souvagya Mohapatra",
  description:
    "Reflections, essays, and perspectives on hospitality, leadership, and destinations across South Asia.",
};

export default function Blogs() {
  return <BlogsPage />;
}
