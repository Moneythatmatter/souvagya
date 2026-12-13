import Image from "next/image";
import Link from "next/link";
import { ThirtyYearsSection } from "@/components/about/ThirtyYearsSection";
import { Navbar } from "@/components/home/Navbar";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";

const accent = "#cc5500";
const linkedInUrl = "https://www.linkedin.com/";

const regions = [
  { name: "India", image: "/images/leadership-india.png", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.png", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.png", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.png", width: 331, height: 266 },
];

export function AboutPage() {
  return (
    <div className="overflow-x-hidden text-[#222]">
      <div className="flex h-dvh w-full flex-col">
        <Navbar />

        <section className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#ebebeb] via-[#ebebeb] to-[#e5e5e5] px-6 lg:px-10">
          <div className="mx-auto grid h-full min-h-0 w-full max-w-[1400px] items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
            <div className="min-w-0">
              <p
                className="pointer-events-none mb-2 font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,4vw,3.5rem)] leading-none text-[#d8d8d8] opacity-35"
                aria-hidden
              >
                <CalligraphySignature
                  text="My story"
                  trigger="mount"
                  delay={0.15}
                />
              </p>
              <MeltyText
                as="h1"
                className="font-[family-name:var(--font-inter)] text-[100px] font-semibold tracking-[-0.023em] text-[#111]"
                lineClassName="leading-[96px] whitespace-nowrap"
                initialScaleX={1}
                initialScaleY={1.12}
                text={[
                  "Behind the title",
                  [
                    "there is a ",
                    { text: "story", style: { color: accent } },
                  ],
                  [{ text: "worth knowing.", style: { color: accent } }],
                ]}
              />
              <p className="hero-copy-rise mt-5 max-w-[32rem] text-[24px] leading-[33px] text-[#555]">
                A career shaped by people, places, and more than three decades of
                experience in hospitality.
              </p>
            </div>
            <div className="flex h-full min-h-0 items-end justify-center self-stretch lg:justify-end">
              <Image
                src="/images/hero-main.png"
                alt="Dr. Souvagya Mohapatra"
                width={717}
                height={877}
                priority
                className="h-[min(100%,820px)] w-auto max-w-full object-contain object-bottom"
                sizes="46vw"
              />
            </div>
          </div>
        </section>
      </div>

      <main>

        {/* Philosophy */}
        <section
          className="relative isolate overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-16 lg:px-10 lg:py-24"
          style={{
            backgroundImage: "url('/images/background-image/about-bg.png')",
          }}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#e5e5e5] via-[#e5e5e5]/75 to-transparent sm:h-40"
            aria-hidden
          />
          <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center gap-10 text-center lg:flex-row lg:items-center lg:gap-16">
            <Image
              src="/images/about-philosophy.png"
              alt="Souvagya Mohapatra at a FICCI event in Odisha"
              width={520}
              height={520}
              className="h-auto w-[min(92vw,380px)] max-w-[420px] shrink-0 object-contain sm:w-[min(85vw,420px)] lg:max-w-[460px]"
              sizes="(max-width: 768px) 92vw, (max-width: 1024px) 420px, 460px"
            />
            <h2 className="max-w-xl text-2xl font-semibold leading-snug tracking-tight text-[#111] sm:max-w-2xl sm:text-3xl lg:max-w-md lg:text-left lg:text-[50px] ">
              It was never just about{" "}
              <span style={{ color: accent }}>managing hotels.</span> It was about
              understanding what makes them work.
            </h2>
          </div>

          <div className="relative z-10 mx-auto mt-16 max-w-3xl text-center lg:mt-24">
            <p className="text-[40px] text-[#444]">
              From The Oberoi Group to MAYFAIR and Atmosphere Core, each chapter
              brought a new perspective on
            </p>
            <p
              className="mt-6 font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,7vw,3.25rem)] leading-tight"
              style={{ color: accent }}
            >
              People, Places And Hospitality.
            </p>
          </div>
        </section>

        {/* Ground up */}
        <section className="relative overflow-hidden bg-[#ebebeb] px-6 py-16 lg:px-10 lg:py-28">
          <div
            className="pointer-events-none absolute -left-16 top-10 size-72 rounded-full bg-white/70 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-10 bottom-8 size-64 rounded-full bg-white/80 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20 xl:gap-24">
            <div className="max-w-xl lg:pt-4">
              <h2 className="text-[2rem] font-semibold leading-[1.15] tracking-tight text-[#111] sm:text-4xl lg:text-[2.65rem]">
                A career built from
                <br />
                the ground up.
              </h2>
              <div className="text-copy mt-8 space-y-6 text-[#6f6f6f]">
                <p>
                  Souvagya Mohapatra began his career with The Oberoi Group before
                  joining{" "}
                  <strong className="font-semibold text-[#4a4a4a]">
                    MAYFAIR Hotels &amp; Resorts
                  </strong>{" "}
                  in 1994.
                </p>
                <p>
                  What followed was a remarkable 30+ year chapter from managing
                  day-to-day hotel operations to becoming Executive Director of one of
                  eastern India&apos;s prominent hospitality groups.
                </p>
                <p>
                  Along the way, he gained experience across operations, marketing,
                  business development and leadership, building an understanding of
                  hospitality from the ground up.
                </p>
              </div>
            </div>
            <figure className="mx-auto flex w-full max-w-[520px] flex-col items-end lg:mx-0 lg:justify-self-end">
              <Image
                src="/images/about-ozen-card.png"
                alt="Team at OZEN Reserve Bolifushi"
                width={754}
                height={493}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 90vw, 520px"
              />
              <figcaption
                className="mt-2 mr-4 -rotate-[8deg] font-[family-name:var(--font-fasthand)] text-[1.85rem] leading-none sm:mr-8 sm:text-[2.15rem]"
                style={{ color: accent }}
              >
                the beginning...
              </figcaption>
            </figure>
          </div>
        </section>

        <ThirtyYearsSection />

        {/* Four countries */}
        <section className="relative overflow-hidden bg-[#f4f4f4] px-6 py-16 lg:px-10 lg:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute top-8 -left-10 size-56 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute top-1/3 right-0 size-72 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-6 left-1/4 size-48 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute right-[18%] bottom-16 size-40 rounded-full bg-white/90 blur-2xl" />
          </div>
          <p className="relative mx-auto max-w-[47rem] text-center text-[clamp(1.35rem,2.3vw,1.85rem)] font-medium leading-[1.45] text-[#3a3a3a]">
            The transition brought an international perspective to a career built
            in Indian hospitality, with responsibilities
            <br />
            <strong className="font-bold text-[#2a2a2a]">
              spanning India, Nepal, Bhutan and Sri Lanka.
            </strong>
          </p>
          <ul className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 items-end gap-x-6 gap-y-12 lg:mt-20 lg:grid-cols-4 lg:gap-x-10">
            {regions.map((region) => (
              <li key={region.name} className="flex flex-col items-center">
                <Image
                  src={region.image}
                  alt=""
                  width={region.width}
                  height={region.height}
                  className="h-[205px] w-auto max-w-full object-contain object-bottom"
                  sizes="250px"
                />
                <p className="mt-4 text-center font-[family-name:var(--font-fasthand)] text-[1.65rem] text-[#3a3a3a]">
                  {region.name}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Outside the boardroom */}
        <section className="relative overflow-hidden bg-[#ececec] px-6 py-16 lg:px-10 lg:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute top-10 left-8 size-64 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute bottom-8 left-1/4 size-48 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute top-16 right-10 size-56 rounded-full bg-white/60 blur-3xl" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
            <div>
              <p
                className="font-[family-name:var(--font-fasthand)] text-[2.6rem] text-[#d5d5d5] opacity-35 sm:text-[3rem]"
                aria-hidden
              >
                <CalligraphySignature text="outside the boardroom" />
              </p>
              <h2 className="mt-3 text-[clamp(2.5rem,5vw,58px)] font-bold leading-[1.05] tracking-tight text-[#111] lg:text-[58px]">
                There&apos;s another
                <br />
                side to the story.
              </h2>
              <div className="mt-8 max-w-md space-y-4 text-[22px] leading-relaxed text-[#6a6a6a]">
                <p>
                  Away from hotel developments, meetings and travel schedules, he
                  values time with family and the calm of nature.
                </p>
                <p>
                  His terrace garden, overlooking Chandaka Wildlife Sanctuary in
                  Odisha, is one of his favourite places to unwind.
                </p>
                <p>
                  A quieter space within a life spent connecting people, places
                  and possibilities.
                </p>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-[560px] lg:justify-self-end">
              <Image
                src="/images/about-boardroom.png"
                alt="Souvagya Mohapatra with family at the 39th World Congress of Poets"
                width={642}
                height={507}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 90vw, 560px"
              />
              <figcaption className="mt-1 pr-4 text-right font-[family-name:var(--font-fasthand)] text-[2.15rem] text-[#cc5500] sm:pr-8 sm:text-[2.4rem]">
                a quieter moment.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Recognition */}
        <section className="relative overflow-hidden bg-[#ececec] px-6 py-16 lg:px-10 lg:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute top-8 left-10 size-56 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute right-8 bottom-10 size-64 rounded-full bg-white/80 blur-3xl" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
            <figure className="mx-auto w-full max-w-[560px] lg:justify-self-start">
              <Image
                src="/images/about-recognition.png"
                alt="Souvagya Mohapatra receiving a doctorate at ICFAI University, Gangtok"
                width={656}
                height={483}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 90vw, 560px"
              />
              <figcaption className="mt-2 pl-2 font-[family-name:var(--font-fasthand)] text-[2.15rem] text-[#cc5500] sm:pl-8 sm:text-[2.4rem]">
                a moment to remember
              </figcaption>
            </figure>
            <div>
              <p className="text-[18px] font-medium text-[#222]">
                2025 / ICFAI University, Gangtok
              </p>
              <h2 className="mt-4 text-[clamp(2.5rem,5vw,58px)] font-bold leading-[1.05] tracking-tight text-[#111] lg:text-[58px]">
                A recognition
                <br />
                of the journey.
                <br />
                Not the end of it.
              </h2>
              <p className="mt-6 text-[22px] font-semibold text-[#cc5500]">
                Doctorate in Philosophy in Hospitality and Tourism
              </p>
              <div className="mt-6 max-w-xl space-y-6 text-[22px] leading-relaxed text-[#6a6a6a]">
                <p>
                  Conferred in recognition of his longstanding contributions to
                  hospitality and tourism.
                </p>
                <p>
                  A milestone that also reflects his commitment to continued
                  learning, mentoring and giving back to the industry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="bg-white px-6 pt-24 pb-20 text-center lg:pt-32 lg:pb-28">
          <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.4rem,5.3vw,4.2rem)] leading-none text-[#cc5500]">
            the journey continues...
          </p>
          <div className="mt-3">
            <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
              The story continues through
            </p>
            <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
              every new responsibility
            </p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-2 sm:mt-12">
            <Image
              src="/images/hotel-keycard.png"
              alt=""
              width={120}
              height={120}
              className="h-[4.75rem] w-auto -rotate-[8deg] object-contain sm:h-[5.25rem]"
              aria-hidden
            />
            <div className="w-[15.5rem]">
              <ArrowLinkCTA
                href={linkedInUrl}
                label="Find Souvagya on LinkedIn"
                variant="accent"
                external
              />
            </div>
          </div>
        </section>

        <footer className="border-t border-[#ebebeb] bg-white px-4 py-5 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 text-[10px] font-medium tracking-[0.14em] text-[#c4c4c4] uppercase sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-[11px]">
            <span>Souvagya Mohapatra</span>
            <span className="hidden text-center sm:block">
              Hospitality. Leadership. Tourism.
            </span>
            <Link
              href="/"
              className="text-center transition-colors hover:text-[#999] sm:text-left"
            >
              Back to the beginning ↑
            </Link>
            <span className="text-center sm:text-right">© 2026</span>
          </div>
        </footer>
      </main>
    </div>
  );
}