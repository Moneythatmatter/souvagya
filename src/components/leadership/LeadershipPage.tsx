import Image from "next/image";
import { Navbar } from "@/components/home/Navbar";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";

const regions = [
  { name: "India", image: "/images/leadership-india.png", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.png", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.png", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.png", width: 331, height: 266 },
];

const focusAreas = [
  {
    num: "01",
    title: "Industry Representation",
    body: "Engagement with professional hospitality bodies, including FHRAI and HRAEI.",
  },
  {
    num: "02",
    title: "Tourism Development",
    body: "Advocacy for destination promotion, investment and long-term tourism opportunity.",
  },
  {
    num: "03",
    title: "Hospitality Education",
    body: "Professional involvement with institutions and initiatives supporting future hospitality talent.",
    emphasized: true,
  },
  {
    num: "04",
    title: "Collaboration Partnerships",
    body: "Connecting business development with new hotels, resorts and destinations.",
  },
];

const storyPolaroids = [
  {
    src: "/images/leadership-polaroid-dinner.png",
    alt: "Dinner with colleagues at a resort",
    width: 542,
    height: 537,
  },
  {
    src: "/images/leadership-polaroid-zen.png",
    alt: "Team beside the ZEN sign at a resort",
    width: 572,
    height: 490,
  },
  {
    src: "/images/leadership-polaroid-garden.png",
    alt: "Dr. Mohapatra in a resort garden",
    width: 571,
    height: 550,
  },
];

function FocusAreaRow({
  num,
  title,
  body,
  emphasized = false,
}: {
  num: string;
  title: string;
  body: string;
  emphasized?: boolean;
}) {
  return (
    <li
      className={`grid gap-3 border-b border-[#e4e4e4] px-2 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,20rem)] sm:items-center sm:gap-6 sm:px-4 lg:px-2 ${
        emphasized ? "bg-[#f3f3f3]" : "bg-transparent"
      }`}
    >
      <p
        className="text-[14px] leading-none font-extrabold"
        style={{ color: accent }}
      >
        {num}/
      </p>
      <h3 className="text-[32px] leading-none font-bold tracking-tight text-[#111]">
        {title}
      </h3>
      <p className="text-[16px] leading-[1.55] text-[#6a6a6a]">{body}</p>
    </li>
  );
}

function BokehWash() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#cc5503]" />
      {[12, 28, 44, 60, 76].map((left, i) => (
        <span
          key={left}
          className="absolute rounded-full bg-white/15 blur-3xl"
          style={{
            width: 120 + i * 40,
            height: 120 + i * 40,
            left: `${left}%`,
            top: `${8 + i * 14}%`,
          }}
        />
      ))}
    </div>
  );
}

export function LeadershipPage() {
  return (
    <div className="overflow-x-hidden text-[#222]">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-white px-6 pt-8 pb-10 lg:px-10 lg:pt-10 lg:pb-14">
          <div className="mx-auto grid max-w-[1400px] items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-6">
            <div className="min-w-0">
              <div className="relative mt-[14rem]">
                <p
                  className="pointer-events-none absolute bottom-full left-0 mb-16 font-[family-name:var(--font-fasthand)] text-[77px] leading-none text-[#e8e8e8] opacity-35"
                  aria-hidden
                >
                  <CalligraphySignature
                    text="Leadership & Impact"
                    trigger="mount"
                    delay={0.15}
                  />
                </p>
                <h1 className="relative font-[family-name:var(--font-inter)] text-[90px] font-semibold tracking-[-0.023em] text-[#111]">
                  <span className="block leading-[86px] whitespace-nowrap">
                    Hospitality knows
                  </span>
                  <span className="block leading-[86px] whitespace-nowrap">
                    no <span style={{ color: accent }}>borders</span>. Neither
                  </span>
                  <span className="block leading-[86px] whitespace-nowrap">
                    does opportunity.
                  </span>
                </h1>
              </div>
              <p
                className="mt-8 text-[24px] font-semibold"
                style={{ color: accent }}
              >
                Dr. Souvagya Mohapatra
              </p>
              <p className="mt-1 text-[24px] font-semibold text-[#1a1a1a]">
                Managing Director – South Asia, Atmosphere Core
              </p>
              <p className="mt-5 max-w-[40rem] text-[24px] leading-[33px] font-semibold text-[#1a1a1a]">
                Four countries. Distinct destinations. New opportunities to shape
                the hospitality landscape.
              </p>
            </div>
            <div className="flex items-end justify-center lg:justify-end">
              <Image
                src="/images/hero-main.png"
                alt="Dr. Souvagya Mohapatra"
                width={717}
                height={877}
                priority
                className="h-[min(78vh,820px)] w-auto max-w-full object-contain object-bottom"
                sizes="46vw"
              />
            </div>
          </div>
        </section>

        {/* Guest arrives */}
        <section className="bg-white px-6 py-16 text-center lg:px-10 lg:py-24">
          <h2 className="mx-auto max-w-5xl text-[64px] font-semibold leading-[1.15] tracking-tight text-[#111]">
            Great <span style={{ color: accent }}>hospitality</span> begins long before
            a guest arrives.
          </h2>
          <p
            className="mt-8 font-[family-name:var(--font-fasthand)] text-[43px]"
            style={{ color: accent }}
          >
            every place has a story...
          </p>
          <p className="mx-auto mt-8 max-w-3xl text-[24px] leading-[33px] font-semibold text-[#1a1a1a]">
            It begins with a destination worth discovering, people who understand its
            character, and the vision to create something meaningful.
          </p>
        </section>

        {/* Four countries */}
        <section className="relative overflow-hidden bg-[#e8e8e8] px-6 py-16 text-center lg:px-10 lg:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-20 left-[6%] size-64 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute top-[38%] -right-10 size-80 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute bottom-8 left-[18%] size-72 rounded-full bg-white/60 blur-3xl" />
            <div className="absolute right-[22%] bottom-16 size-48 rounded-full bg-white/80 blur-2xl" />
          </div>
          <div className="relative">
            <h2 className="text-[58px] leading-[1.05] font-bold tracking-tight text-[#111]">
              <span className="block" style={{ color: accent }}>
                Four countries.
              </span>
              <span className="block">One evolving vision.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[46rem] text-[28px] leading-[1.5] text-[#6a6a6a]">
              At Atmosphere Core, Dr. Mohapatra leads regional business development
              and expansion, bringing international hospitality brands into new
              markets.
            </p>
            <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-2 items-end gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-10">
              {regions.map((region) => (
                <li key={region.name} className="flex flex-col items-center">
                  <Image
                    src={region.image}
                    alt=""
                    width={region.width}
                    height={region.height}
                    className="h-[200px] w-full object-contain object-bottom"
                    sizes="240px"
                  />
                  <p className="mt-3 font-[family-name:var(--font-fasthand)] text-[26px] text-[#3a3a3a]">
                    {region.name}
                  </p>
                </li>
              ))}
            </ul>
            <p
              className="mt-16 font-[family-name:var(--font-fasthand)] text-[40px]"
              style={{ color: accent }}
            >
              explore the four markets
            </p>
            <p className="mx-auto mt-16 max-w-[34rem] text-[18px] leading-[1.65] text-[#6a6a6a]">
              His work connects developers, partners, destinations, and the ambition
              to create
            </p>
            <p
              className="mx-auto mt-6 text-[50px] leading-[1.15] font-bold tracking-tight"
              style={{ color: accent }}
            >
              <span className="block">hospitality experiences that reflect</span>
              <span className="block">the character of each location.</span>
            </p>
          </div>
        </section>

        {/* Odisha */}
        <section className="bg-white px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative max-w-[42rem]">
              <p
                className="pointer-events-none absolute -top-14 left-0 font-[family-name:var(--font-fasthand)] text-[72px] leading-none text-[#ececec] opacity-35"
                aria-hidden
              >
                <CalligraphySignature text="roots" />
              </p>
              <h2 className="relative text-[58px] leading-[1.05] font-bold tracking-tight text-[#111]">
                <span className="block">
                  <span style={{ color: accent }}>Odisha</span> deserves
                </span>
                <span className="block">the world&apos;s</span>
                <span className="block">attention.</span>
              </h2>
              <p
                className="mt-5 text-[13px] font-semibold tracking-[0.12em] uppercase"
                style={{ color: accent }}
              >
                The Oberoi Group · Early luxury hospitality experience
              </p>
              <p className="mt-4 max-w-[28rem] text-[16px] leading-[1.65] text-[#6a6a6a]">
                From the heritage of Konark to the natural beauty of Chilika, Odisha
                offers a distinctive combination of culture, landscape and tourism
                potential.
              </p>
            </div>
            <figure className="justify-self-center lg:justify-self-end">
              <Image
                src="/images/leadership-konark.png"
                alt="The Konark Sun Temple in Odisha"
                width={693}
                height={604}
                className="max-w-full object-contain max-[767px]:!h-auto max-[767px]:!w-full"
                style={{ width: "545.61px", height: "447.22px" }}
                sizes="546px"
              />
              <figcaption
                className="mt-1 pr-2 text-right font-[family-name:var(--font-fasthand)] text-[36px]"
                style={{ color: accent }}
              >
                rooted in Odisha...
              </figcaption>
            </figure>
          </div>

          <div className="mx-auto mt-16 grid max-w-[1160px] items-center gap-12 lg:mt-24 lg:grid-cols-2 lg:gap-16">
            <figure className="justify-self-center lg:justify-self-start">
              <Image
                src="/images/leadership-chariot.png"
                alt="Festival chariots in Odisha"
                width={686}
                height={594}
                className="max-w-full object-contain max-[767px]:!h-auto max-[767px]:!w-full"
                style={{ width: "545.61px", height: "447.22px" }}
                sizes="546px"
              />
              <figcaption
                className="mt-2 text-center font-[family-name:var(--font-fasthand)] text-[36px]"
                style={{ color: accent }}
              >
                A global perspective. Local roots.
              </figcaption>
            </figure>
            <div className="max-w-[42rem]">
              <h2 className="text-[58px] leading-[1.05] font-bold tracking-tight text-[#111]">
                <span className="block">
                  Every <span style={{ color: accent }}>destination</span>
                </span>
                <span className="block">has a story worth</span>
                <span className="block">sharing.</span>
              </h2>
              <p className="mt-6 max-w-[32rem] text-[16px] leading-[1.65] text-[#6a6a6a]">
                Dr. Mohapatra has advocated for hospitality investment and development
                that could bring greater recognition to the state while supporting its
                economic growth.
              </p>
            </div>
          </div>
        </section>

        {/* Industry impact */}
        <section className="relative overflow-hidden px-6 pt-16 pb-10 text-center text-white lg:px-10 lg:pt-28 lg:pb-12">
          <BokehWash />
          <div className="relative z-10 mx-auto max-w-4xl">
            <h2 className="text-[58px] leading-[1.05] font-bold tracking-tight">
              A stronger industry creates opportunities far beyond hotels.
            </h2>
          </div>
          <StoryPolaroidStrip />

          <div className="relative z-10 mx-auto mt-20 max-w-5xl text-center lg:mt-24">
            <p className="font-[family-name:var(--font-fasthand)] text-[40px] text-white">
              beyond the business
            </p>
            <h2 className="mx-auto mt-6 max-w-3xl text-[64px] leading-[1.02] font-bold tracking-tight">
              The future of hospitality is a collective effort.
            </h2>
            <div className="relative mx-auto mt-16 w-[min(100%,844px)]">
              <Image
                src="/images/leadership-jury.png"
                alt="Hotelier India Awards 2024 Grand Jury Meet"
                width={844}
                height={563}
                className="h-auto w-full"
                sizes="844px"
              />
              <p className="pointer-events-none absolute bottom-[7%] -left-[2%] font-[family-name:var(--font-fasthand)] text-[40px] leading-none text-white">
                beyond the business
              </p>
            </div>
          </div>
        </section>

        {/* Beyond hotel doors */}
        <section className="bg-white px-6 pt-8 pb-16 lg:px-10 lg:pt-10 lg:pb-24">
          <div className="mx-auto max-w-6xl">
            <p
              className="text-right font-[family-name:var(--font-fasthand)] text-[40px]"
              style={{ color: accent }}
            >
              looking beyond the hotel doors
            </p>
            <ul className="mt-12 border-t border-[#e4e4e4]">
              {focusAreas.map((item) => (
                <FocusAreaRow key={item.num} {...item} />
              ))}
            </ul>
          </div>
        </section>

        <JourneyClosingSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function StoryPolaroidStrip() {
  return (
    <div className="relative z-10 mt-12 flex items-center justify-center lg:mt-16">
      {storyPolaroids.map((item, index) => (
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className={`relative object-contain max-[767px]:!h-auto max-[767px]:!w-[46vw] ${index === 1 ? "z-20 max-[767px]:!-ml-[16vw] lg:-ml-48" : ""} ${index === 2 ? "max-[767px]:!-ml-[16vw] lg:-ml-48" : ""}`}
          style={{ width: "468.32px", height: "383.87px" }}
          sizes="468px"
        />
      ))}
    </div>
  );
}