import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";

export function BoardroomContent({
  signatureTrigger = "inView",
  signatureActive,
  compactForStage = false,
}: {
  signatureTrigger?: "inView" | "mount" | "manual";
  signatureActive?: boolean;
  compactForStage?: boolean;
}) {
  return (
    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
      <div data-boardroom-copy className="will-change-transform">
        <p
          className="font-[family-name:var(--font-fasthand)] text-[2rem] text-[#d5d5d5] opacity-35 sm:text-[2.6rem] lg:text-[3rem]"
          aria-hidden
        >
          <CalligraphySignature
            text="outside the boardroom"
            trigger={signatureTrigger}
            active={signatureActive}
          />
        </p>
        <h2 className="mt-2 text-[clamp(1.85rem,4.6vw,58px)] font-bold leading-[1.05] tracking-tight text-[#111] lg:mt-3 lg:text-[58px]">
          There&apos;s another
          <br />
          side to the story.
        </h2>
        <div
          className={
            compactForStage
              ? "mt-4 max-w-md space-y-2.5 text-[clamp(0.95rem,1.45vw,22px)] leading-[1.5] text-[#6a6a6a] lg:mt-8 lg:space-y-4 lg:leading-relaxed"
              : "mt-8 max-w-md space-y-4 text-[22px] leading-relaxed text-[#6a6a6a]"
          }
        >
          <p>
            Away from hotel developments, meetings and travel schedules, he
            values time with family and the calm of nature.
          </p>
          <p>
            His terrace garden, overlooking Chandaka Wildlife Sanctuary in
            Odisha, is one of his favourite places to unwind.
          </p>
          <p>
            A quieter space within a life spent connecting people, places and
            possibilities.
          </p>
        </div>
      </div>
      <figure
        data-boardroom-figure
        className="mx-auto w-full max-w-[560px] will-change-transform lg:justify-self-end"
      >
        <Image
          src="/images/about-boardroom.png"
          alt="Souvagya Mohapatra with family at the 39th World Congress of Poets"
          width={642}
          height={507}
          className={
            compactForStage
              ? "mx-auto h-auto max-h-[26svh] w-auto max-w-full object-contain sm:max-h-[34svh] lg:max-h-[56svh] lg:w-full"
              : "h-auto w-full"
          }
          sizes="(max-width: 1024px) 90vw, 560px"
        />
        <figcaption className="mt-1 pr-4 text-right font-[family-name:var(--font-fasthand)] text-[1.75rem] text-[#cc5500] sm:pr-8 sm:text-[2.15rem] lg:text-[2.4rem]">
          a quieter moment.
        </figcaption>
      </figure>
    </div>
  );
}

export function AboutBoardroomSection() {
  return (
    <section className="relative hidden overflow-hidden bg-[#ececec] px-6 py-16 lg:px-10 lg:py-24 motion-reduce:block">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-10 left-8 size-64 rounded-full bg-white/80 blur-3xl" />
        <div className="absolute bottom-8 left-1/4 size-48 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute top-16 right-10 size-56 rounded-full bg-white/60 blur-3xl" />
      </div>
      <BoardroomContent />
    </section>
  );
}
