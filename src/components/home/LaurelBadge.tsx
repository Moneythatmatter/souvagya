import Image from "next/image";

const leaf = "#c34332";

export function LaurelBadge({ label }: { label: string }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden>
      <Image
        src="/images/laurel-left.webp"
        alt=""
        width={17}
        height={39}
        className="h-12 w-auto origin-bottom -rotate-[7deg] sm:h-[3.35rem]"
      />
      <span
        className="min-w-[2.4rem] px-0.5 text-center font-[family-name:var(--font-inter)] text-[0.7rem] font-semibold leading-none tracking-[0.04em]"
        style={{ color: leaf }}
      >
        {label}
      </span>
      <Image
        src="/images/laurel-right.webp"
        alt=""
        width={17}
        height={39}
        className="h-12 w-auto origin-bottom rotate-[7deg] sm:h-[3.35rem]"
      />
    </div>
  );
}
