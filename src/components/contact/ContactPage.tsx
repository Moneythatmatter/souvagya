import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { Navbar } from "@/components/home/Navbar";
import { PageFooter } from "@/components/shared/PageFooter";

const accent = "#b34c18";
const linkedInUrl = "https://www.linkedin.com/in/iamsouvagyamohapatra";

export function ContactPage() {
  return (
    <div className="overflow-x-clip bg-[#f0efeb] text-[#1c1a17]">
      <Navbar backgroundClassName="bg-[#f0efeb]" />

      <main>
        <section className="relative overflow-hidden bg-[#f0efeb] px-6 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:flex lg:min-h-[calc(100svh-5.25rem)] lg:items-center lg:px-10 lg:py-14 xl:px-14">
          <div className="relative mx-auto grid w-full max-w-[1360px] gap-10 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:items-stretch lg:gap-10 xl:gap-12">
            {/* Left column: editorial copy, direct links, and veranda artwork */}
            <div className="relative flex flex-col justify-start lg:min-h-[640px] lg:translate-x-6 xl:translate-x-10">
              <div className="relative z-10 max-w-none">
                <p
                  className="font-[family-name:var(--font-fasthand)] text-[clamp(1.85rem,2.5vw,2.25rem)] leading-tight"
                  style={{ color: accent }}
                >
                  A space for conversation
                </p>

                <h1
                  data-gsap-reveal
                  className="mt-3 font-['Times_New_Roman',Times,serif] text-[clamp(2.45rem,4.1vw,3.9rem)] leading-[1.04] font-medium tracking-[-0.025em] text-[#1c1a17]"
                >
                  <span className="block lg:whitespace-nowrap">
                    Great conversations
                  </span>
                  <span className="block lg:whitespace-nowrap">
                    often lead to new
                  </span>
                  <span
                    className="block lg:whitespace-nowrap"
                    style={{ color: accent }}
                  >
                    possibilities.
                  </span>
                </h1>

                <p
                  className="mt-5 max-w-[26.5rem] font-['Times_New_Roman',Times,serif] text-[16px] leading-[1.56] text-[#35322e] sm:text-[17px]"
                >
                  Whether it&apos;s a perspective on hospitality, an opportunity
                  to collaborate, or simply a meaningful exchange of ideas,
                  every connection begins somewhere.
                </p>

                <div className="mt-8">
                  <h2
                    data-gsap-reveal
                    className="font-['Times_New_Roman',Times,serif] text-[21px] leading-[1.2] font-semibold tracking-[-0.01em] text-[#1c1a17] sm:text-[23px]"
                  >
                    Connect directly
                  </h2>

                  <ul className="mt-4 flex flex-col items-start gap-3.5">
                    <li>
                      <Link
                        href={linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3.5 text-[17px] text-[#1c1a17] transition-colors hover:text-[#b34c18]"
                      >
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#262421] text-[13px] font-bold tracking-tight transition-colors group-hover:border-[#b34c18]">
                          in
                        </span>
                        <span className="font-['Times_New_Roman',Times,serif]">
                          LinkedIn
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[13px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </Link>
                    </li>

                    <li>
                      <a
                        href="#contact-form"
                        className="group inline-flex items-center gap-3.5 text-[17px] text-[#1c1a17] transition-colors hover:text-[#b34c18]"
                      >
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#262421] transition-colors group-hover:border-[#b34c18]">
                          <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span className="font-['Times_New_Roman',Times,serif]">
                          Email inquiry
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[13px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Desktop veranda artwork tucked cleanly in bottom-right corner */}
              <div className="pointer-events-none absolute right-[-16px] bottom-[-24px] z-0 hidden w-[590px] lg:block xl:right-[-20px] xl:bottom-[-32px] xl:w-[710px]">
                <Image
                  src="/images/contact-veranda-illustration.webp"
                  alt=""
                  width={1536}
                  height={1024}
                  priority
                  className="h-auto w-full object-contain select-none"
                  sizes="(min-width: 1280px) 710px, 590px"
                  aria-hidden
                />
              </div>

              {/* Mobile & tablet artwork below Connect directly */}
              <div className="pointer-events-none relative z-0 mt-6 w-full max-w-[460px] self-end lg:hidden">
                <Image
                  src="/images/contact-veranda-illustration.webp"
                  alt=""
                  width={1536}
                  height={1024}
                  priority
                  className="h-auto w-full object-contain select-none"
                  sizes="92vw"
                  aria-hidden
                />
              </div>
            </div>

            {/* Right column: inquiry form card */}
            <div className="relative z-10 w-full max-w-[540px] justify-self-center lg:max-w-none lg:-translate-x-6 lg:justify-self-stretch xl:-translate-x-10">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <PageFooter wrapperClassName="border-t border-[#e3e0dc]" />
    </div>
  );
}
