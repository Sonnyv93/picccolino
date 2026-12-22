import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import OrderBar from "@/components/OrderBar";
import PageHero from "@/components/PageHero";
import heroPhoto from "../../../public/photos/room/sauce-pot.webp";
import catering from "@/data/catering.json";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Catering in Toms River, NJ — Trays & Party Packages",
  description:
    "Italian catering from Piccolino in Toms River, NJ. Half and full trays of pasta, chicken, eggplant parmigiana and salads, plus per-person party packages. Serving Ocean County and the Jersey Shore. Call (732) 270-2020.",
  path: "/catering",
  ogTitle: "Catering in Toms River, NJ | Piccolino Italian Kitchen",
  ogDescription:
    "Half and full catering trays plus per-person party packages, from a family-owned Italian kitchen in Toms River.",
});

type TrayItem = {
  name: string;
  note?: string;
  price?: string;
  half?: string;
  full?: string;
};

export default function CateringPage() {
  return (
    <main id="main">
      <Nav />
      <PageHero
        photo={heroPhoto}
        crumb="Catering"
        eyebrow="Catering"
        title="Catering from our kitchen to"
        accent="your table."
        lede={`Trays of the food we cook every day — pasta, chicken, eggplant parmigiana, salads and sides — for parties, offices and family gatherings around Toms River and Ocean County. ${catering.trayNote}.`}
      />

      <section className="bg-ink px-6 pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl">
          {/* Tray pricing — rendered in full, no click required, so search
              engines and AI answer engines can actually read the prices. */}
          <div className="grid gap-x-14 gap-y-14 md:grid-cols-2">
            {catering.trays.map((cat) => (
              <div key={cat.name}>
                <h2 className="mb-5 border-b border-brass/40 pb-2 font-display text-2xl text-brass">
                  {cat.name}
                </h2>
                <ul className="space-y-3">
                  {(cat.items as TrayItem[]).map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline gap-3">
                        <span className="text-cream">{item.name}</span>
                        <span className="flex-1 border-b border-dotted border-cream/15" />
                        <span className="whitespace-nowrap font-sans text-sm tracking-wide text-brass">
                          {item.half ? `${item.half} / ${item.full}` : item.price}
                        </span>
                      </div>
                      {item.note && (
                        <p className="mt-1 text-xs leading-relaxed text-stone">
                          {item.note}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-12 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-stone">
            Half / full tray pricing · Menu updated {catering.updated}
          </p>

          <div className="mt-10 glass-card glass-card-gold rounded-[24px] p-8">
            <h2 className="font-display text-2xl text-cream">
              Planning something bigger?
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-stone">
              {catering.note} For a sit-down party in our dining room, see our{" "}
              <a
                href="/private-parties"
                className="text-brass underline underline-offset-4 transition-colors hover:text-cream"
              >
                private party packages
              </a>
              .
            </p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={site.phoneHref}
                className="inline-block btn-gold btn-lg px-8 py-4"
              >
                Call {site.phone}
              </a>
              <a
                href="/menus/piccolino-catering-menu.pdf"
                className="font-sans text-xs uppercase tracking-[0.22em] text-stone underline underline-offset-4 transition-colors hover:text-cream"
              >
                Download the catering menu (PDF)
              </a>
            </div>
          </div>

          <nav aria-label="Related pages" className="mt-14 border-t border-cream/10 pt-8">
            <p className="eyebrow mb-4">More from Piccolino</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone">
              <li><a className="transition-colors hover:text-cream" href="/menu">Lunch &amp; dinner menu</a></li>
              <li><a className="transition-colors hover:text-cream" href="/private-parties">Private parties</a></li>
              <li><a className="transition-colors hover:text-cream" href="/faq">Questions &amp; hours</a></li>
              <li><a className="transition-colors hover:text-cream" href="/#reservations">Visit us in Toms River</a></li>
            </ul>
          </nav>
        </div>
      </section>

      <Footer />
      <OrderBar />
      <JsonLd
        data={breadcrumb([
          { name: "Piccolino Italian Kitchen", path: "/" },
          { name: "Catering", path: "/catering" },
        ])}
      />
    </main>
  );
}
