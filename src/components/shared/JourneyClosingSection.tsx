"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import {
  SIGNATURE_LINES,
  type SignatureText,
} from "@/components/shared/signaturePaths";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const linkedInUrl = "https://www.linkedin.com/in/iamsouvagyamohapatra";

function isSignatureText(text: string): text is SignatureText {
  return text in SIGNATURE_LINES;
}

type JourneyClosingSectionProps = {
  lineOne?: string;
  lineTwo?: string;
  mobileLines?: readonly SignatureText[];
  variant?: "default" | "about";
  showKeyTag?: boolean;
  className?: string;
};

function AboutStyleClosingSection({
  lineOne,
  lineTwo,
  mobileLines,
  className = "",
}: {
  lineOne: SignatureText;
  lineTwo: SignatureText;
  mobileLines?: readonly SignatureText[];
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [closeActive, setCloseActive] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const closeItems = Array.from(
      section.querySelectorAll<HTMLElement>("[data-close-item]"),
    );
    const keytagFloat = section.querySelector<HTMLElement>(
      "[data-close-keytag-float]",
    );

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const targets = closeItems.length > 0 ? closeItems : [section];
      let closeShown = false;

      gsap.set(targets, { y: 34, opacity: 0 });

      if (keytagFloat) {
        gsap.fromTo(
          keytagFloat,
          { y: 6, rotation: -1.4 },
          {
            y: -14,
            rotation: 1.4,
            duration: 2.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          },
        );
      }

      const showClose = () => {
        if (closeShown) return;
        closeShown = true;
        setCloseActive(true);
        gsap.killTweensOf(targets);
        gsap.fromTo(
          targets,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
            overwrite: true,
          },
        );
      };

      const hideClose = () => {
        if (!closeShown) return;
        closeShown = false;
        setCloseActive(false);
        gsap.killTweensOf(targets);
        gsap.set(targets, { y: 34, opacity: 0 });
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onEnter: showClose,
        onEnterBack: showClose,
        onRefresh: (self) => {
          if (self.isActive) showClose();
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top 92%",
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onLeaveBack: hideClose,
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  const mobileSignatureLines =
    mobileLines && mobileLines.length > 0 ? mobileLines : [lineOne, lineTwo];
  const mobileDelayStep = mobileSignatureLines.length > 2 ? 0.35 : 0.65;

  return (
    <section
      ref={sectionRef}
      className={`flex min-h-[88svh] flex-col items-center justify-center bg-white px-6 py-24 text-center sm:min-h-[100svh] lg:py-32 motion-reduce:block motion-reduce:min-h-0 ${className}`}
    >
      <div data-close-item className="mb-6 sm:mb-8">
        <div
          data-close-keytag-float
          className="inline-block will-change-transform"
        >
          <Image
            src="/images/hotel-keycard.webp"
            alt=""
            width={120}
            height={120}
            className="mx-auto h-[4.75rem] w-auto -rotate-[8deg] object-contain sm:h-[5.5rem]"
            aria-hidden
          />
        </div>
      </div>

      <div data-close-item>
        {/* Mobile calligraphy */}
        <div className="sm:hidden">
          {mobileSignatureLines.map((line, index) => (
            <p
              key={line}
              className={`${index > 0 ? "mt-1 " : ""}font-[family-name:var(--font-fasthand)] text-[clamp(2.1rem,9.8vw,3.1rem)] leading-[0.95] text-[#1a1a1a]`}
            >
              <span className="sr-only">{line}</span>
              <CalligraphySignature
                text={line}
                align="center"
                trigger="manual"
                active={closeActive}
                lineHeight={0.95}
                delay={0.05 + index * mobileDelayStep}
                stagger={0.035}
                strokeDuration={0.36}
              />
            </p>
          ))}
        </div>

        {/* Desktop / tablet 2-line calligraphy */}
        <div className="hidden sm:block">
          <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,6.8vw,5.5rem)] leading-[0.92] text-[#1a1a1a]">
            <span className="sr-only">{lineOne}</span>
            <CalligraphySignature
              text={lineOne}
              align="center"
              trigger="manual"
              active={closeActive}
              lineHeight={0.92}
              delay={0.05}
              stagger={0.035}
              strokeDuration={0.36}
            />
          </p>
          <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,6.8vw,5.5rem)] leading-[0.92] text-[#1a1a1a]">
            <span className="sr-only">{lineTwo}</span>
            <CalligraphySignature
              text={lineTwo}
              align="center"
              trigger="manual"
              active={closeActive}
              lineHeight={0.92}
              delay={0.75}
              stagger={0.035}
              strokeDuration={0.36}
            />
          </p>
        </div>
      </div>

      <div
        data-close-item
        className="mx-auto mt-10 flex w-[15.5rem] justify-center sm:mt-12"
      >
        <ArrowLinkCTA
          href={linkedInUrl}
          label="Find Souvagya on LinkedIn"
          variant="accent"
          external
        />
      </div>

      <p
        data-close-item
        className="mt-10 -rotate-[3deg] font-[family-name:var(--font-fasthand)] text-[clamp(1.85rem,8.8vw,4.2rem)] leading-none text-[#cc5500] sm:mt-12"
      >
        <span className="sr-only">the journey continues...</span>
        <CalligraphySignature
          text="the journey continues..."
          align="center"
          trigger="manual"
          active={closeActive}
          lineHeight={1}
          delay={1.45}
          stagger={0.032}
          strokeDuration={0.34}
        />
      </p>
    </section>
  );
}

export function JourneyClosingSection({
  lineOne = "Shaping destinations.",
  lineTwo = "Creating possibilities.",
  mobileLines,
  variant = "default",
  className = "",
}: JourneyClosingSectionProps) {
  if (
    variant === "about" &&
    isSignatureText(lineOne) &&
    isSignatureText(lineTwo)
  ) {
    return (
      <AboutStyleClosingSection
        lineOne={lineOne}
        lineTwo={lineTwo}
        mobileLines={mobileLines}
        className={className}
      />
    );
  }

  return (
    <section
      className={`bg-white px-6 pt-24 pb-20 text-center lg:pt-32 lg:pb-28 ${className}`}
    >
      <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.4rem,5.3vw,4.2rem)] leading-none text-[#cc5500]">
        the journey continues...
      </p>
      <div className="mt-3">
        <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
          {lineOne}
        </p>
        <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
          {lineTwo}
        </p>
      </div>
      <div className="mt-10 flex items-center justify-center gap-2 sm:mt-12">
        <Image
          src="/images/hotel-keycard.webp"
          alt=""
          width={120}
          height={120}
          className="h-[4.75rem] w-auto -rotate-[8deg] object-contain sm:h-[5.25rem]"
          aria-hidden
        />
        <div className="w-[15.5rem]">
          <Link
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-[15px] font-medium tracking-[0.01em]"
            style={{ color: accent }}
          >
            Find Souvagya on LinkedIn
            <span className="text-[17px] leading-none" aria-hidden>
              ↗
            </span>
          </Link>
          <div className="mt-2.5 h-px w-full bg-[#cfcfcf]" aria-hidden />
        </div>
      </div>
    </section>
  );
}
