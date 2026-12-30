import Image from "next/image";
import { Navbar } from "@/components/home/Navbar";
import {
  LeadershipCountriesBeatContent,
  LeadershipCountriesGlow,
  LeadershipHospitalitySection,
  LeadershipOdishaBeatContent,
  LeadershipVisionBeatContent,
} from "@/components/leadership/LeadershipHospitalitySection";
import { LeadershipImpactInkSection } from "@/components/leadership/LeadershipImpactInkSection";
import { LeadershipIntroSection } from "@/components/leadership/LeadershipIntroSection";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { PageFooter } from "@/components/shared/PageFooter";

const accent = "#cc5500";

const regions = [
  { name: "India", image: "/images/leadership-india.webp", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.webp", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.webp", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.webp", width: 331, height: 266 },
];

export function LeadershipPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <main>
        {/* Hero */}
        <div className="relative overflow-x-clip bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(255,253,249,0.92)_0%,transparent_70%),linear-gradient(180deg,#fcf9f4_0%,#faf5ee_58%,#f5ebe0_100%)]">
          {/* Subtle warm grain overlay */}
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.3]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(160,130,100,0.08) 0.75px, transparent 0.75px)",
              backgroundSize: "14px 14px",
            }}
            aria-hidden
          />

          <Navbar backgroundClassName="bg-transparent" />

          <Image
            src="/images/background-image/leadership/01-Hero-Mountain-and-Grove.webp"
            alt=""
            width={1536}
            height={1024}
            priority
            className="pointer-events-none absolute top-[320px] -left-8 z-[1] h-auto w-[280px] object-contain opacity-75 mix-blend-multiply select-none sm:top-[260px] sm:left-0 sm:w-[440px] sm:opacity-90 lg:top-[240px] lg:w-[clamp(480px,48vw,720px)]"
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 440px, 48vw"
            aria-hidden
          />

          <Image
            src="/images/background-image/leadership/02-Hero-Coastal-Palms.webp"
            alt=""
            width={1234}
            height={1275}
            priority
            className="pointer-events-none absolute top-[290px] -right-8 z-[1] h-auto w-[240px] object-contain opacity-75 mix-blend-multiply select-none sm:top-[230px] sm:right-0 sm:w-[360px] sm:opacity-90 lg:top-[200px] lg:w-[clamp(360px,40vw,580px)]"
            sizes="(max-width: 640px) 240px, (max-width: 1024px) 360px, 40vw"
            aria-hidden
          />

          <section className="relative z-10 flex w-full flex-col items-center justify-center bg-transparent px-6 pt-6 pb-4 sm:pt-8 sm:pb-6 lg:px-10 lg:pt-8 lg:pb-8">
            <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">
              <div className="relative mb-5 inline-flex flex-col items-center -rotate-[5deg] sm:mb-6">
                <p
                  className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2rem,4vw,3.15rem)] leading-none text-[#6e645b]"
                  aria-hidden
                >
                  <span className="sr-only">Leadership &amp; Impact</span>
                  <CalligraphySignature
                    text="Leadership & Impact"
                    color="#6e645b"
                    align="center"
                    trigger="mount"
                    delay={0.12}
                  />
                </p>
                <svg
                  viewBox="0 0 260 18"
                  fill="none"
                  className="pointer-events-none -mt-0.5 h-3.5 w-[210px] sm:h-4 sm:w-[260px]"
                  aria-hidden
                >
                  <path
                    d="M6 15C74 4 176 3 254 11"
                    stroke={accent}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeOpacity="0.9"
                  />
                </svg>
              </div>

              <MeltyText
                as="h1"
                className="text-center font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(2.25rem,5.4vw,4.75rem)] font-normal tracking-[-0.025em] text-[#221f1c]"
                lineClassName="leading-[1.06] whitespace-nowrap"
                initialScaleX={1}
                initialScaleY={1.1}
                text={[
                  "Hospitality knows",
                  [
                    "no ",
                    { text: "borders", style: { color: accent } },
                    ". Neither",
                  ],
                  "does opportunity.",
                ]}
              />
            </div>
          </section>

          <div className="relative z-[2] flex w-full justify-center bg-transparent px-4 pt-6 pb-8 sm:pt-8 sm:pb-10">
            <div className="relative aspect-[4/3] w-[min(78vw,440px)] overflow-hidden sm:aspect-[16/11] sm:w-[min(70vw,480px)]">
              <Image
                src="/images/leadership/Screenshot_20260828_091634_Photos.jpg"
                alt="Dr. Souvagya Mohapatra"
                fill
                priority
                className="object-cover object-[50%_18%] [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
                sizes="(max-width: 640px) 78vw, 480px"
              />
            </div>
          </div>
        </div>

        <LeadershipIntroSection />

        <LeadershipHospitalitySection regions={regions} />

        {/* Reduced-motion fallback for Four Countries, Vision & Odisha */}
        <section className="relative hidden overflow-hidden bg-[#e8e8e8] px-6 py-16 text-center lg:px-10 lg:py-24 motion-reduce:block">
          <LeadershipCountriesGlow />
          <div className="relative space-y-16">
            <LeadershipCountriesBeatContent regions={regions} />
            <LeadershipVisionBeatContent />
          </div>
        </section>

        <section className="hidden bg-white px-6 py-16 lg:px-10 lg:py-24 motion-reduce:block">
          <LeadershipOdishaBeatContent />
        </section>

        {/* Odisha continuation */}
        <section
          id="leadership-odisha-continuation"
          className="relative z-20 flex min-h-[100svh] flex-col justify-center overflow-hidden bg-white px-6 pt-14 pb-28 sm:pt-20 sm:pb-36 lg:px-10 lg:pt-28 lg:pb-44 motion-reduce:min-h-0 motion-reduce:py-16 lg:motion-reduce:pb-44"
        >
          <Image
            src="/images/background-image/leadership/08-Odisha-Lion-and-Jagannath-Temple.webp"
            alt=""
            width={2167}
            height={726}
            className="pointer-events-none absolute inset-x-0 bottom-0 sm:bottom-[-16%] z-0 h-auto w-full object-contain object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)]"
            sizes="100vw"
            aria-hidden
          />
          <div className="relative z-10 mx-auto grid max-w-[1220px] items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <figure className="order-2 relative justify-self-center lg:order-1 lg:justify-self-start">
              <Image
                src="/images/leadership-chariot.webp"
                alt="Festival chariots in Odisha"
                width={686}
                height={594}
                className="max-w-full object-contain max-[767px]:!h-auto max-[767px]:!w-full"
                style={{ width: "545.61px", height: "447.22px" }}
                sizes="546px"
              />
              <figcaption
                className="mt-2 text-center font-[family-name:var(--font-fasthand)] text-[32px] sm:text-[36px] lg:hidden"
                style={{ color: accent }}
              >
                A global perspective. Local roots.
              </figcaption>
            </figure>
            <div className="order-1 max-w-[44rem] lg:order-2">
              <h2 className="font-[family-name:var(--font-poppins)] text-[clamp(2rem,4.1vw,60px)] leading-[1.06] font-normal tracking-tight text-[#111]">
                <span className="block sm:whitespace-nowrap">
                  Every <span style={{ color: accent }}>destination</span> has
                </span>
                <span className="block sm:whitespace-nowrap">
                  a story worth sharing.
                </span>
              </h2>
              <p className="mt-5 max-w-[34rem] text-[15.5px] leading-[1.6] text-[#6a6a6a] sm:text-[18px]">
                Dr. Mohapatra has advocated for hospitality investment and development
                that could bring greater recognition to the state while supporting its
                economic growth.
              </p>
              <p
                className="mt-7 hidden font-[family-name:var(--font-fasthand)] text-[40px] leading-tight lg:block"
                style={{ color: accent }}
              >
                A global perspective. Local roots.
              </p>
            </div>
          </div>
        </section>

        {/* Industry impact */}
        <LeadershipImpactInkSection />

      </main>

      <PageFooter />
    </div>
  );
}