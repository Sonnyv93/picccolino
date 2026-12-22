import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import OrderBar from "@/components/OrderBar";
import PageHero from "@/components/PageHero";
import heroPhoto from "../../../public/photos/room/bread-oil.webp";
import menu from "@/data/menu.json";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Menu — Lunch & Dinner in Toms River, NJ",
  description:
    "The full Piccolino Italian Kitchen menu in Toms River, NJ. Lunch appetizers, salads, pastas and specialties, plus dinner antipasti, handmade pasta, chicken, steak and seafood. Order online or call (732) 270-2020.",
  path: "/menu",
  ogTitle: "Menu | Piccolino Italian Kitchen, Toms River NJ",
  ogDescription:
    "Lunch and dinner at a family-owned Italian kitchen on Fischer Blvd — handmade pasta, chicken, steak and seafood.",
});

type Item = { name: string; description?: string; price?: string };

// Menu schema, built from the same menu.json the page renders.
const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": `${SITE_URL}/menu#menu`,
  name: "Piccolino Italian Kitchen Menu",
  inLanguage: "en-US",
  hasMenuSection: menu.categories.map((c) => ({
    "@type": "MenuSection",
    name: c.name,
    description: c.note,
    hasMenuItem: (c.items as Item[]).map((i) => ({
      "@type": "MenuItem",
      name: i.name,
      ...(i.description ? { description: i.description } : {}),
      ...(i.price
        ? {
            offers: {
              "@type": "Offer",
              price: i.price.replace(/[^0-9./]/g, "").split("/")[0].trim(),
              priceCurrency: "USD",
            },
          }
        : {}),
    })),
  })),
};

export default function MenuPage() {
  return (
    <main id="main">
      <Nav />
      <PageHero
        photo={heroPhoto}
        crumb="Menu"
        eyebrow="Lunch & Dinner"
        title="Everything we"
        accent="cook."
        lede="Lunch runs Monday through Friday, dinner Monday through Saturday. Handmade pasta, chicken, steak and seafood, served in our dining room on Fischer Blvd in Toms River or ordered for pickup."
      />

      <section className="bg-ink px-6 pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl">
          {menu.categories.map((cat) => (
            <div key={cat.id} className="mb-16 md:mb-20">
              <h2 className="font-display text-3xl text-cream md:text-4xl">
                {cat.name}
              </h2>
              <p className="mt-2 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-brass">
                {cat.subtitle} · {cat.note}
              </p>
              <ul className="mt-8 space-y-5">
                {(cat.items as Item[]).map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xl text-cream md:text-2xl">
                        {item.name}
                      </span>
                      <span className="flex-1 border-b border-dotted border-cream/15" />
                      {item.price && (
                        <span className="whitespace-nowrap font-sans text-sm tracking-widest text-brass">
                          {item.price}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-stone">
                        {item.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="glass-card glass-card-gold rounded-[24px] p-8">
            <h2 className="font-display text-2xl text-cream">Order or reserve</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-stone">
              {site.reservations.line} {site.reservations.lunch}
            </p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={site.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block btn-gold btn-lg px-8 py-4"
              >
                Order Online
              </a>
              <a
                href={site.phoneHref}
                className="font-sans text-xs uppercase tracking-[0.22em] text-stone underline underline-offset-4 transition-colors hover:text-cream"
              >
                Call {site.phone}
              </a>
            </div>
          </div>

          <nav aria-label="Related pages" className="mt-14 border-t border-cream/10 pt-8">
            <p className="eyebrow mb-4">More from Piccolino</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone">
              <li><a className="transition-colors hover:text-cream" href="/catering">Catering trays</a></li>
              <li><a className="transition-colors hover:text-cream" href="/private-parties">Private parties</a></li>
              <li><a className="transition-colors hover:text-cream" href="/faq">Questions &amp; hours</a></li>
              <li><a className="transition-colors hover:text-cream" href="/">Back to the restaurant</a></li>
            </ul>
          </nav>
        </div>
      </section>

      <Footer />
      <OrderBar />
      <JsonLd data={menuSchema} />
      <JsonLd
        data={breadcrumb([
          { name: "Piccolino Italian Kitchen", path: "/" },
          { name: "Menu", path: "/menu" },
        ])}
      />
    </main>
  );
}
