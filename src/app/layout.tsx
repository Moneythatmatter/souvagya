import type { Metadata } from "next";
import {
  Fasthand,
  Geist,
  Geist_Mono,
  Inter,
  Open_Sans,
  Poppins,
} from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { TitleAppear } from "@/components/shared/TitleAppear";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fasthand = Fasthand({
  variable: "--font-fasthand",
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["600"],
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Souvagya Mohapatra",
  description:
    "Dr. Souvagya Mohapatra — Managing Director, (India, Nepal, Bhutan and Sri Lanka). Hospitality leadership across four countries.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${fasthand.variable} ${inter.variable} ${openSans.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-poppins)]">
        <ScrollToTop />
        <TitleAppear />
        {children}
      </body>
    </html>
  );
}
