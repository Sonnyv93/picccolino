import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import OrderBar from "@/components/OrderBar";
import PageHero from "@/components/PageHero";
import heroPhoto from "../../../public/photos/room/dining-room.webp";
import catering from "@/data/catering.json";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ — Hours, Reservations, Catering & Parties",
  description:
    "Answers about Piccolino Italian Kitchen in Toms River, NJ: opening hours, how reservations work, walk-in lunch, catering trays, private parties, online ordering and holiday hours.",
  path: "/faq",
  ogTitle: "FAQ | Piccolino Italian Kitchen, Toms River NJ",
  ogDescription:
    "Hours, reservations, catering, private parties and ordering — answered.",
});

// Every answer below comes from src/data/site.ts or the real menus.
// Nothing here states a policy the restaurant has not actually given us.
const FAQS = [
  {
    q: "Where is Piccolino Italian Kitchen?",
    a: `We are at ${site.address.street}, Suite 2, ${site.address.city}, ${site.address.state} ${site.address.zip} — on Fischer Blvd in Toms River, Ocean County, a few minutes from the barrier island beaches.`,
  },
  {
    q: "What are your hours?",
    a: "Lunch is served Monday through Friday, 12:30 PM to 3:00 PM. Dinner is Monday through Friday, 5:00 PM to 9:00 PM, and Saturday from 4:30 PM to 9:00 PM. We are closed on Sunday.",
  },
  {
    q: "Do you take reservations?",
    a: `Yes, by phone. ${site.reservations.line} Call us at ${site.phone} and we will get you on the book.`,
  },
  {
    q: "Can I walk in for lunch?",
    a: `${site.reservations.lunch} Come in any weekday between 12:30 PM and 3:00 PM and we will find you a table.`,
  },
  {
    q: "Do you cater?",
    a: `We do. Catering trays come in half and full sizes — ${catering.trayNote.toLowerCase()} — covering appetizers, salads, sides, pasta and entrées. You can see the full tray pricing on our catering page, or call ${site.phone}.`,
  },
  {
    q: "Can I book a private party?",
    a: "Yes. We host showers, rehearsal dinners, birthdays, christenings and office parties in our dining room, with family-style packages priced per person. Parties are booked by phone — call and ask for party planning.",
  },
  {
    q: "Can I order online for pickup?",
    a: `Yes. Online ordering goes through Toast, which sends the order straight to our kitchen. We are also on ${site.delivery
      .map((d) => d.name)
      .join(" and ")} for delivery.`,
  },
  {
    q: "Are you open on holidays?",
    a: `${site.holidays.line} The quickest way to check is to call ${site.phone} or look at our Instagram or Facebook.`,
  },
  {
    q: "How long has Piccolino been around?",
    a: "Our family has been feeding the shore for more than 35 years. It started on Fischer Blvd as Rockafellas Clam Bar & Grill and grew into Rockafellas By The Sea in Ortley Beach. Piccolino is the family's Italian kitchen.",
  },
];

export default function FaqPage() {
  return (
    <main id="main">
      <Nav />
      <PageHero
        photo={heroPhoto}
        crumb="FAQ"
        eyebrow="Questions"
        title="Everything people"
        accent="ask us."
        lede="Hours, reservations, catering, parties and ordering — the things we get asked on the phone every day, written down."
      />

      <section className="bg-ink px-6 pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl">
          <dl className="divide-y divide-cream/10 border-y border-cream/10">
            {FAQS.map((f) => (
              <div key={f.q} className="py-8">
                <dt className="font-display text-xl text-cream md:text-2xl">
                  {f.q}
                </dt>
                <dd className="mt-3 max-w-3xl leading-relaxed text-stone">{f.a}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 glass-card glass-card-gold rounded-[24px] p-8">
            <h2 className="font-display text-2xl text-cream">
              Still need a hand?
            </h2>
            <p className="mt-3 leading-relaxed text-stone">
              The fastest answer is always the phone — someone in the kitchen
              will pick up.
            </p>
            <a
              href={site.phoneHref}
              className="mt-6 inline-block btn-gold btn-lg px-8 py-4"
            >
              Call {site.phone}
            </a>
          </div>

          <nav aria-label="Related pages" className="mt-14 border-t border-cream/10 pt-8">
            <p className="eyebrow mb-4">More from Piccolino</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone">
              <li><a className="transition-colors hover:text-cream" href="/menu">Lunch &amp; dinner menu</a></li>
              <li><a className="transition-colors hover:text-cream" href="/catering">Catering trays</a></li>
              <li><a className="transition-colors hover:text-cream" href="/private-parties">Private parties</a></li>
              <li><a className="transition-colors hover:text-cream" href="/#reservations">Hours &amp; directions</a></li>
            </ul>
          </nav>
        </div>
      </section>

      <Footer />
      <OrderBar />
      <JsonLd data={faqSchema(FAQS.map((f) => ({ q: f.q, a: f.a })))} />
      <JsonLd
        data={breadcrumb([
          { name: "Piccolino Italian Kitchen", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
    </main>
  );
}
