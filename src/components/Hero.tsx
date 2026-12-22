"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap, MOTION_OK } from "@/lib/gsap";
import Magnetic from "@/components/Magnetic";
import { site } from "@/data/site";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Parallax: video layer drifts slower than the scroll (transform-only, scrubbed)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(videoRef.current, {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative h-[100svh] overflow-hidden">
      {/* ── Hero backdrop ────────────────────────────────────────────────
          The storefront at night, sitting behind the wordmark as a faint
          watermark behind the motto and the order buttons. */}
      <div ref={videoRef} className="absolute inset-0 -bottom-[22%]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,#25331d_0%,#162013_45%,#0d120b_100%)]" />
        {/* On phones the photo is sized so the whole sign fits the screen */}
        <div className="absolute inset-x-0 top-0 h-[62svh] md:h-full">
        <Image
          src="/photos/room/storefront-night.webp"
          alt="The lit Piccolino Italian Kitchen storefront at night on Fischer Blvd in Toms River, New Jersey"
          fill
          priority
          className="object-cover object-[53%_50%] opacity-95"
          sizes="(max-width: 767px) 170vw, 100vw"
        />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent md:hidden" />
        </div>
        {/* feather the photo's edges into the dark field */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_46%,rgba(13,18,11,0.88)_92%)]" />
      </div>

      {/* Scrim weighted to the lower half — keeps the sign bright up top while
          the motto and buttons stay readable below */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/30 to-ink" />
      {/* soft pool of shade behind the words so the small gold type stays readable */}
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-[radial-gradient(ellipse_at_50%_55%,rgba(13,18,11,0.72),transparent_68%)]" />

      {/* Title */}
      <div className="relative z-20 flex h-full flex-col items-center justify-end px-6 pb-28 text-center md:pb-32">
        <motion.p
          className="eyebrow mb-8"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Toms River · New Jersey
        </motion.p>

        {/* The name is carried by the sign in the photograph — no wordmark here.
            Screen readers still need it, so it lives in a visually-hidden h1. */}
        <h1 className="sr-only">
          Piccolino Italian Kitchen — Toms River, New Jersey
        </h1>

        {/* House motto, carried over from the family's first place */}
        <motion.figure
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <blockquote className="glass-text-gold font-display text-4xl italic md:text-6xl">
            &ldquo;Love at first bite&rdquo;
          </blockquote>
          <figcaption className="mt-2 font-sans text-[0.65rem] uppercase tracking-[0.3em] text-brass">
            — Rockafellas Clam Bar &amp; Grill
          </figcaption>
        </motion.figure>

        {/* Primary call to action */}
        <motion.div
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Magnetic>
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block btn-gold btn-lg px-10 py-4"
            >
              Order Online
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={site.phoneHref}
              className="inline-block btn-ghost btn-lg border border-cream/30 px-10 py-4 text-cream hover:border-cream/70"
            >
              Call {site.phone}
            </a>
          </Magnetic>
        </motion.div>

        <motion.p
          className="mt-6 font-sans text-[0.7rem] uppercase tracking-[0.22em] text-cream/70"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          Reservations by phone from {site.reservations.callFrom} · Lunch walk-in
        </motion.p>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        <span className="flex h-12 w-7 items-start justify-center rounded-full border border-cream/30 pt-2">
          <span className="scroll-hint-dot h-2 w-[3px] rounded-full bg-brass" />
        </span>
      </motion.a>
    </section>
  );
}
