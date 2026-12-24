import { Navbar } from "@/components/home/Navbar";
import { PageFooter } from "@/components/shared/PageFooter";
import { ContactForm } from "@/components/contact/ContactForm";

const accent = "#cc5500";
const paperBg = "bg-[#ebebeb]";

export function ContactPage() {
  return (
    <div className="overflow-x-hidden text-[#222]">
      <Navbar />

      <main>
        <section className={`${paperBg} px-6 py-14 lg:px-10 lg:py-24`}>
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="max-w-full">
              <p
                className="font-[family-name:var(--font-fasthand)] text-[40px] sm:text-3xl"
                style={{ color: accent }}
              >
                A space for conversation
              </p>
              <h1 className="mt-6 text-[80px] font-semibold leading-snug tracking-tight text-[#111] lg:text-[70px]">
                Great conversations often lead to new possibilities.
              </h1>
              <p className="text-copy mt-6 text-[#666]">
                Whether it&apos;s a perspective on hospitality, an opportunity to
                collaborate, or simply a meaningful exchange of ideas, every
                connection begins somewhere.
              </p>
            </div>

            <div className="w-full max-w-md justify-self-center lg:justify-self-end">
              <ContactForm />
              <p
                className="mt-6 text-right font-[family-name:var(--font-fasthand)] text-2xl"
                style={{ color: accent }}
              >
                hello, let&apos;s talk...
              </p>
            </div>
          </div>
        </section>

      </main>

      <PageFooter
        variant="default"
        showBackgroundImage={false}
        wrapperClassName="bg-white"
        mutedClassName="text-[#c4c4c4]"
        footerClassName="border-t border-[#ebebeb] bg-white"
      />
    </div>
  );
}