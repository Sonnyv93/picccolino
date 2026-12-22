import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import OrderBar from "@/components/OrderBar";
import PageHero from "@/components/PageHero";
import heroPhoto from "../../../public/photos/room/long-table.webp";
import catering from "@/data/catering.json";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Private Parties & Events in Toms River, NJ",
  description:
    "Host a private party at Piccolino Italian Kitchen in Toms River, NJ. Family-style per-person packages for showers, rehearsal dinners, birthdays and office parties at the Jersey Shore. Call (732) 270-2020 to book.",
  path: "/private-parties",
  ogTitle: "Private Parties & Events | Piccolino Italian Kitchen",
  ogDescription:
    "Family-style party packages in our Toms River dining room — showers, rehearsal dinners, birthdays and office parties.",
});

export default function PrivatePartiesPage() {
  return (
    <main id="main">
      <Nav />
      <PageHero
        photo={heroPhoto}
        crumb="Private Parties"
        eyebrow="Private Parties & Events"
        title="Put the whole table"
        accent="together."
        lede="Showers, rehearsal dinners, birthdays, christenings and office parties in our dining room in Toms River. Family-style courses priced per person, served the way we would feed our own family."
      />

      <section className="bg-ink px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <Image
                src="/photos/room/party-setup.webp"
                alt="Long tables set for a private party at Piccolino in Toms River, with sunflowers, wine and white linens along a brick wall"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 46vw, 92vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <Image
                src="/photos/room/party-group.webp"
                alt="Guests raising a glass around a long table during a party at Piccolino Italian Kitchen"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 46vw, 92vw"
              />
            </div>
          </div>

          <h2 className="mt-20 font-display text-3xl text-cream md:text-4xl">
            Party packages
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-stone">
            Each package is priced per person and served family style. Pick one
            for the whole table, then choose your courses.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
            {catering.packages.map((p) => (
              <article
                key={p.price}
                className={`glass-card flex flex-col rounded-[24px] p-7 md:p-8 ${
                  p.featured ? "glass-card-gold" : ""
                }`}
              >
                <div className="mb-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl text-cream">${p.price}</span>
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-stone">
                    per person
                  </span>
                </div>
                <h3 className="mb-6 font-display text-xl italic text-brass">{p.name}</h3>
                <div className="flex-1 space-y-5">
                  {p.courses.map((c) => (
                    <div key={c.title}>
                      <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-cream/80">
                        {c.title}
                        {c.choice && <span className="text-stone"> · {c.choice}</span>}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-stone">{c.items}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-cream/10 pt-4 font-sans text-[0.65rem] uppercase tracking-[0.22em] text-brass">
                  {p.included}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 glass-card glass-card-gold rounded-[24px] p-8">
            <h2 className="font-display text-2xl text-cream">Booking a party</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-stone">
              {catering.note} Parties are booked by phone — give us a call and
              ask for party planning, and we will walk you through the room,
              the courses and the timing.
            </p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={site.phoneHref}
                className="inline-block btn-gold btn-lg px-8 py-4"
              >
                Call {site.phone}
              </a>
              <a
                href="/menus/piccolino-private-party-menu.pdf"
                className="font-sans text-xs uppercase tracking-[0.22em] text-stone underline underline-offset-4 transition-colors hover:text-cream"
              >
                Download the party menu (PDF)
              </a>
            </div>
          </div>

          <nav aria-label="Related pages" className="mt-14 border-t border-cream/10 pt-8">
            <p className="eyebrow mb-4">More from Piccolino</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone">
              <li><a className="transition-colors hover:text-cream" href="/catering">Catering trays</a></li>
              <li><a className="transition-colors hover:text-cream" href="/menu">Lunch &amp; dinner menu</a></li>
              <li><a className="transition-colors hover:text-cream" href="/faq">Questions &amp; hours</a></li>
              <li><a className="transition-colors hover:text-cream" href="/#room">See the dining room</a></li>
            </ul>
          </nav>
        </div>
      </section>

      <Footer />
      <OrderBar />
      <JsonLd
        data={breadcrumb([
          { name: "Piccolino Italian Kitchen", path: "/" },
          { name: "Private Parties", path: "/private-parties" },
        ])}
      />
    </main>
  );
}
