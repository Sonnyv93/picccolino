"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK } from "@/lib/gsap";
import diningRoom from "../../public/photos/room/dining-room.webp";
import breadOil from "../../public/photos/room/bread-oil.webp";
import kitchenLine from "../../public/photos/room/kitchen-line.webp";
import longTable from "../../public/photos/room/long-table.webp";
import rosesTiramisu from "../../public/photos/room/roses-tiramisu.webp";
import partySetup from "../../public/photos/room/party-setup.webp";
import partyGroup from "../../public/photos/room/party-group.webp";
import waterService from "../../public/photos/room/water-service.webp";
import saucePot from "../../public/photos/room/sauce-pot.webp";

// Scenes rather than plated dishes — these stay as photographs, softened at the
// edges so they settle into the dark page instead of sitting on top of it.
const scenes = [
  {
    src: diningRoom,
    alt: "The dining room at Piccolino in Toms River, tables set with white linens under warm light",
    caption: "The dining room",
    span: "md:col-span-5 md:mt-16",
  },
  {
    src: breadOil,
    alt: "Bread service — olive oil, herbs and grated cheese on a wooden board",
    caption: "Bread & oil, every table",
    span: "md:col-span-4",
  },
  {
    src: kitchenLine,
    alt: "Pans working on the kitchen line at Piccolino during dinner service",
    caption: "On the line",
    span: "md:col-span-3 md:mt-24",
  },
  {
    src: longTable,
    alt: "A long table set for a group dinner in the Piccolino dining room",
    caption: "Room for the whole family",
    span: "md:col-span-7",
  },
  {
    src: rosesTiramisu,
    alt: "Tiramisu and fresh roses by the host stand",
    caption: "Dolci at the door",
    span: "md:col-span-5 md:mt-20",
  },
  {
    src: partySetup,
    alt: "The dining room set for a private party, sunflowers and wine on every table",
    caption: "Set for a private party",
    span: "md:col-span-7",
  },
  {
    src: partyGroup,
    alt: "Guests raising a glass around a long table at Piccolino",
    caption: "Salute",
    span: "md:col-span-5 md:mt-16",
  },
  {
    src: waterService,
    alt: "San Pellegrino and Acqua Panna on the table with a Piccolino card",
    caption: "Still or sparkling",
    span: "md:col-span-4",
  },
  {
    src: saucePot,
    alt: "A full pot of tomato sauce simmering on the kitchen range",
    caption: "The sauce, every morning",
    span: "md:col-span-8 md:mt-12",
  },
];

export default function Room() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".room-figure",
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="room"
      className="mx-auto max-w-6xl px-6 py-28 md:py-40"
    >
      <p className="eyebrow mb-6">The Place</p>
      <h2 className="display-xl glass-text mb-16 font-display md:mb-24">
        Come sit with us<span className="glass-text-gold italic">.</span>
      </h2>

      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        {scenes.map((s) => (
          <figure key={s.caption} className={`room-figure group ${s.span}`}>
            <div className="photo-soft relative aspect-[4/5] overflow-hidden rounded-[28px]">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                placeholder="blur"
                className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                sizes="(min-width: 768px) 45vw, 90vw"
              />
            </div>
            <figcaption className="mt-4 font-sans text-[0.7rem] uppercase tracking-[0.3em] text-stone">
              {s.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
