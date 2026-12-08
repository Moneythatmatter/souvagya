"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

type Region = {
  name: string;
  image: string;
  width: number;
  height: number;
};

const STAGGER = 0.16;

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
      { threshold: 0.28 },
    );
    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  return (
    <ul
      ref={listRef}
      className="relative grid grid-cols-2 items-end gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8"
    >
      {regions.map((region, index) => (
        <li
          key={region.name}
          data-country
          className="country-rise relative z-10 flex flex-col items-center"
          style={{ animationDelay: `${index * STAGGER}s` }}
        >
          <Image
            src={region.image}
            alt=""
            width={region.width}
            height={region.height}
            className="h-[220px] w-auto max-w-full object-contain object-bottom"
            sizes="280px"
          />
          <p className="mt-4 text-center font-[family-name:var(--font-fasthand)] text-[1.65rem] text-[#3a3a3a]">
            {region.name}
          </p>
        </li>
      ))}
    </ul>
  );
}
