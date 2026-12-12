"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";

type Region = {
  name: string;
  image: string;
  width: number;
  height: number;
};

const STAGGER = 0.16;
const FLOAT_PHASES = [0, 0.27, 0.54, 0.81];
const FLOAT_DURATIONS = [2.4, 2.8, 2.6, 3.0];

export function CountryRow({ regions }: { regions: Region[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = [...list.querySelectorAll<HTMLElement>("[data-country]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const show = () => {
      items.forEach((item) => {
        item.classList.remove("country-rise-pending");
        item.classList.add("is-shown");
      });
    };

    const rect = list.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.88 && rect.bottom > 80;
    if (inView) {
      show();
      return;
    }

    items.forEach((item) => item.classList.add("country-rise-pending"));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const targets = [
      ...list.querySelectorAll<HTMLElement>("[data-country-float]"),
    ];
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      targets.forEach((target, index) => {
        const tilt = index % 2 === 0 ? 0.8 : -0.8;
        const duration = FLOAT_DURATIONS[index % FLOAT_DURATIONS.length];
        const phase = FLOAT_PHASES[index % FLOAT_PHASES.length];

        gsap
          .fromTo(
            target,
            { y: 6, rotation: -tilt },
            {
              y: -18,
              rotation: tilt,
              duration,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
          )
          .progress(phase);
      });
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <ul
      ref={listRef}
      className="relative grid grid-cols-1 items-end gap-y-12 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-8"
    >
      {regions.map((region, index) => (
        <li
          key={region.name}
          data-country
          className="country-rise relative z-10 flex flex-col items-center"
          style={{ animationDelay: `${index * STAGGER}s` }}
        >
          <div data-country-float className="will-change-transform">
            <Image
              src={region.image}
              alt=""
              width={region.width}
              height={region.height}
              className="h-[220px] w-auto max-w-full object-contain object-bottom"
              sizes="280px"
            />
          </div>
          <p className="mt-4 text-center font-[family-name:var(--font-fasthand)] text-[1.65rem] text-[#3a3a3a]">
            {region.name}
          </p>
        </li>
      ))}
    </ul>
  );
}
