import Link from "next/link";

export function SiteFooter() {
  return (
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
  );
}