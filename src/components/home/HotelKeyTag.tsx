import Image from "next/image";

type HotelKeyTagProps = {
  className?: string;
};

export function HotelKeyTag({ className = "" }: HotelKeyTagProps) {
  return (
    <Image
      src="/images/hotel-key-tag.webp"
      alt=""
      width={172}
      height={268}
      className={`object-contain mix-blend-lighten ${className}`}
      aria-hidden
    />
  );
}