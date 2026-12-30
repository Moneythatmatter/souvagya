"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaThreads,
  FaXTwitter,
} from "react-icons/fa6";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "My Journey", href: "/my-journey" },
  { label: "Leadership", href: "/leadership" },
  { label: "Recognition & Media", href: "/recognition" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
] as const;

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/souvagya.mohapatra?gwpx=eDNyZjBoOG1ueXpn",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1KyHss4u5Z/",
    Icon: FaFacebook,
  },
  {
    label: "X",
    href: "https://x.com/iam_souvagya",
    Icon: FaXTwitter,
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@souvagya.mohapatra",
    Icon: FaThreads,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    Icon: FaLinkedin,
  },
] as const;

export function SiteFooter({
  topHref = "/",
  mutedClassName = "text-[#3d3a36]",
  className = "border-t border-[#ece7e4] bg-[#fcfaf9]",
}: {
  topHref?: string;
  mutedClassName?: string;
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <footer className={`px-4 py-6 sm:px-6 lg:px-10 ${className}`}>
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-4 xl:gap-6">
        {/* Left accent line + brand name */}
        <div className="flex shrink-0 items-center gap-4 xl:gap-6">
          <span
            className="hidden h-px w-8 bg-[#cc5500]/55 lg:block xl:w-14"
            aria-hidden
          />
          <Link
            href={topHref}
            className="text-[12px] font-semibold tracking-[0.1em] text-[#cc5500] uppercase transition-opacity hover:opacity-80 sm:text-[13px]"
          >
            Dr. Souvagya Mohapatra
          </Link>
        </div>

        {/* Left vertical divider */}
        <span
          className="hidden h-4 w-px shrink-0 bg-[#cc5500]/55 lg:block"
          aria-hidden
        />

        {/* Navigation links */}
        <nav
          aria-label="Footer navigation"
          className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[13.5px] font-medium sm:gap-x-6 lg:gap-x-5 xl:gap-x-7 ${mutedClassName}`}
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "border-b-[1.5px] border-[#cc5500] pb-0.5 text-[#cc5500]"
                    : "hover:text-[#cc5500]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Middle vertical divider */}
        <span
          className="hidden h-4 w-px shrink-0 bg-[#cc5500]/55 lg:block"
          aria-hidden
        />

        {/* Social links */}
        <div
          aria-label="Social links"
          className="flex shrink-0 items-center gap-3.5 text-[#2d2b29]"
        >
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex items-center justify-center transition-colors duration-200 hover:text-[#cc5500]"
            >
              <Icon className="size-[17px]" aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Right vertical divider */}
        <span
          className="hidden h-4 w-px shrink-0 bg-[#cc5500]/55 lg:block"
          aria-hidden
        />

        {/* Copyright + right accent line */}
        <div className="flex shrink-0 items-center gap-4 xl:gap-6">
          <span className="text-[13px] font-medium text-[#3d3a36]">© 2026</span>
          <span
            className="hidden h-px w-8 bg-[#cc5500]/55 lg:block xl:w-14"
            aria-hidden
          />
        </div>
      </div>
    </footer>
  );
}
