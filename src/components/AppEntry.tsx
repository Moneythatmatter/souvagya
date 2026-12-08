"use client";

import { useState } from "react";
import { HomePage } from "@/components/home/HomePage";
import { InkBleedCanvas } from "@/components/loading/InkBleedCanvas";
import { LoadingAudio } from "@/components/loading/LoadingAudio";

export function AppEntry() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <div className={introDone ? undefined : "pointer-events-none"}>
        <HomePage />
      </div>

      {!introDone && (
        <div className="pointer-events-none fixed inset-0 z-[100]">
          <LoadingAudio />
          <InkBleedCanvas onComplete={() => setIntroDone(true)} />
        </div>
      )}
    </>
  );
}