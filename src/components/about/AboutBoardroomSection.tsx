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
    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
      <div data-boardroom-copy className="will-change-transform lg:pl-12 xl:pl-20">
        <div className="relative">
          <p
            className="font-[family-name:var(--font-fasthand)] text-[2rem] text-[#d5d5d5] opacity-35 sm:text-[2.6rem] lg:pointer-events-none lg:absolute lg:bottom-full lg:left-0 lg:mb-3 lg:text-[3rem]"
            aria-hidden
          >
            <CalligraphySignature
              text="outside the boardroom"
              trigger={signatureTrigger}
              active={signatureActive}
            />
          </p>
          <h2 className="mt-2 text-[clamp(2.15rem,6vw,58px)] font-normal leading-[1.05] tracking-tight text-[#111] lg:mt-0 lg:text-[58px]">
            There&apos;s another
            <br />
            side to the story.
          </h2>
          <div
            className={
              compactForStage
                ? "mt-4 max-w-[38rem] space-y-2.5 text-[clamp(0.95rem,1.3vw,20px)] leading-[1.5] text-[#6a6a6a] lg:mt-8 lg:space-y-4 lg:leading-relaxed"
                : "mt-8 max-w-[38rem] space-y-4 text-[clamp(1rem,1.3vw,20px)] leading-relaxed text-[#6a6a6a]"
            }
          >
            <p>
              Away from hotel developments, meetings and travel schedules,
              <br className="hidden lg:block" /> he values time with family and
              the calm of nature.
            </p>
            <p>
              His terrace garden, overlooking Chandaka Wildlife Sanctuary
              <br className="hidden lg:block" /> in Odisha, is one of his
              favourite places to unwind.
            </p>
            <p>
              A quieter space within a life spent connecting
              <br className="hidden lg:block" /> people, places and possibilities.
            </p>
          </div>
        </div>
      </div>
      <figure
        data-boardroom-figure
        className="relative mx-auto mt-4 w-full max-w-[560px] will-change-transform lg:mt-0 lg:justify-self-end"
      >
        <Image
          src="/images/about-boardroom.webp"
          alt="Souvagya Mohapatra with family at the 39th World Congress of Poets"
          width={642}
          height={507}
          className={
            compactForStage
              ? "mx-auto h-auto max-h-[31svh] w-[min(86vw,380px)] object-contain sm:max-h-[36svh] lg:max-h-[56svh] lg:w-full"
              : "h-auto w-full"
          }
          sizes="(max-width: 1024px) 92vw, 560px"
        />
        <figcaption className="mt-1 pr-2 text-right font-[family-name:var(--font-fasthand)] text-[2.15rem] text-[#cc5500] sm:pr-6 sm:text-[2.35rem] lg:pointer-events-none lg:absolute lg:top-full lg:right-0 lg:mt-2 lg:pr-0 lg:text-[2.4rem]">
          a quieter moment.
        </figcaption>
      </figure>
    </div>
  );
}

export function AboutBoardroomSection() {
  return (
    <section className="relative hidden overflow-hidden bg-[#ececec] px-6 pt-10 pb-16 lg:px-10 lg:pt-16 lg:pb-24 motion-reduce:block">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-10 left-8 size-64 rounded-full bg-white/80 blur-3xl" />
        <div className="absolute bottom-8 left-1/4 size-48 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute top-16 right-10 size-56 rounded-full bg-white/60 blur-3xl" />
      </div>
      <Image
        src="/images/new-background-images/06-Flowering-Coastal-Garden.webp"
        alt=""
        width={2172}
        height={724}
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-auto w-[105%] max-w-[1050px] object-contain object-left-bottom mix-blend-multiply select-none sm:w-[82%] lg:w-[68%] xl:w-[66%]"
        sizes="(max-width: 1024px) 105vw, 1050px"
        aria-hidden
      />
      <div className="relative z-10">
        <BoardroomContent />
      </div>
    </section>
  );
}
