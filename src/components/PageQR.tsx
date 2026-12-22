import Image from "next/image";

/**
 * Scannable QR to one of our own pages. Clicking it opens the page too, since
 * nobody can scan the phone they are holding.
 * Codes come from scripts/make-qr.py.
 */
export default function PageQR({
  code,
  href,
  title,
  text,
}: {
  code: "catering" | "private-parties";
  href: string;
  title: string;
  text: string;
}) {
  return (
    <a
      href={href}
      className="glass-card group flex items-center gap-5 rounded-[24px] p-5 md:gap-6 md:p-6"
    >
      <span className="block shrink-0 rounded-2xl bg-cream p-2.5 transition-transform duration-300 group-hover:scale-[1.03]">
        <Image
          src={`/qr/${code}.svg`}
          alt={`QR code for ${title}`}
          width={128}
          height={128}
          className="h-24 w-24 md:h-32 md:w-32"
        />
      </span>
      <span>
        <span className="block font-display text-xl italic text-cream transition-colors group-hover:text-brass md:text-2xl">
          {title}
        </span>
        <span className="mt-1.5 block text-sm leading-relaxed text-stone">
          {text}
        </span>
      </span>
    </a>
  );
}
