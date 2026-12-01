import Image from "next/image";

const storyImage = "/images/story-portrait.jpg";
const quoteAccent = "#cc5500";

export function MyStorySection() {
  return (
    <section id="about" className="bg-[#ebebeb] pt-16 pb-12 sm:pt-20 lg:pt-24 lg:pb-14">
      <div className="mx-auto flex justify-center px-4 sm:px-6 lg:px-10">
        <div className="inline-flex max-w-full flex-col items-center gap-8 sm:gap-10 lg:flex-row lg:items-center lg:gap-7 xl:gap-11">
          <p
            className="pointer-events-none shrink-0 self-start pl-1 font-[family-name:var(--font-fasthand)] text-[clamp(3.25rem,11vw,4.75rem)] leading-none whitespace-nowrap text-[#c8c8c8] -rotate-[14deg] lg:self-center lg:pl-0 lg:text-[clamp(3.75rem,4.8vw,5.25rem)] lg:-rotate-[15deg] opacity-35"
            aria-hidden
          >
            My story
          </p>

          <div className="shrink-0">
            <div className="bg-white p-2.5 shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
              <div className="relative aspect-square w-[min(76vw,268px)] sm:w-[292px] lg:w-[296px]">
                <Image
                  src={storyImage}
                  alt="Souvagya Mohapatra at an event"
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 768px) 76vw, 296px"
                />
              </div>
            </div>
          </div>

          <div className="origin-left -rotate-[6deg] text-center lg:ml-1 lg:text-left">
            <p className="font-[family-name:var(--font-fasthand)] text-[2.2rem] leading-[1.12] text-black sm:text-[2.45rem] lg:text-[2.65rem]">
              Every guest matters
            </p>
            <p
              className="font-[family-name:var(--font-fasthand)] text-[2.2rem] leading-[1.12] sm:text-[2.45rem] lg:text-[2.65rem]"
              style={{ color: quoteAccent }}
            >
              Every detail counts
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}