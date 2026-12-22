// Shared header for the standalone pages (catering, parties, menu, FAQ).
// Server-rendered: every word is in the HTML for crawlers.

import Image, { type StaticImageData } from "next/image";

export default function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  crumb,
  photo,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede: string;
  crumb: string;
  photo: StaticImageData;
}) {
  return (
    <header className="relative overflow-hidden bg-ink px-6 pb-16 pt-36 md:pb-28 md:pt-48">
      {/* decorative: the words carry the meaning */}
      <div aria-hidden className="absolute inset-0 md:left-1/3">
        <Image
          src={photo}
          alt=""
          fill
          priority
          placeholder="blur"
          className="object-cover opacity-50 md:opacity-80"
          sizes="(min-width: 768px) 67vw, 100vw"
        />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/50 to-transparent md:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />
      </div>
      <div className="relative mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 font-sans text-[0.65rem] uppercase tracking-[0.22em] text-stone">
            <li>
              <a href="/" className="transition-colors hover:text-cream">
                Piccolino
              </a>
            </li>
            <li aria-hidden>·</li>
            <li className="text-cream/70">{crumb}</li>
          </ol>
        </nav>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="glass-text font-display text-4xl leading-[1.05] md:text-6xl">
          {title}
          {accent && " "}
          {accent && <span className="glass-text-gold whitespace-nowrap italic">{accent}</span>}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
          {lede}
        </p>
      </div>
    </header>
  );
}
