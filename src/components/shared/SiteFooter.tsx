import Link from "next/link";

export function SiteFooter({
  topHref = "/",
  mutedClassName = "text-[#c4c4c4]",
  className = "border-t border-[#ebebeb] bg-white",
}: {
  topHref?: string;
  mutedClassName?: string;
  className?: string;
}) {
  return (
    <footer className={`px-4 py-5 sm:px-6 lg:px-10 ${className}`}>
      <div
        className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 text-[10px] font-medium tracking-[0.12em] uppercase sm:flex-nowrap sm:gap-6 sm:text-[11px] sm:tracking-[0.14em] ${mutedClassName}`}
      >
        <span>Souvagya Mohapatra</span>
        <span className="hidden text-center sm:block">
          Hospitality. Leadership. Tourism.
        </span>
        <Link
          href={topHref}
          className="text-right transition-colors hover:text-[#999] sm:text-left"
        >
          Back to the beginning ↑
        </Link>
        <span className="w-full text-center sm:w-auto sm:text-right">
          © 2026
        </span>
      </div>
    </footer>
  );
}