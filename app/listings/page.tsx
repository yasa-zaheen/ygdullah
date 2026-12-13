import type { Metadata } from "next";
import { ListingCard } from "@/components/listing-card";
import { listings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Listings",
  description:
    "Sample homes in Tampa, Bradenton, and the Gulf Coast. Illustrative listings in Abdullah Mumtaz’s market.",
};

export default function ListingsPage() {
  return (
    <main id="main" className="bg-canvas">
      <section className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-8 md:pt-24">
        <p className="hero-in text-eyebrow text-ash uppercase">Listings</p>
        <h1 className="hero-in hero-in-delay-2 font-display mt-4 max-w-3xl text-[2.8rem] leading-[1.05] font-light text-ink md:text-heading-1">
          Sample homes in the towns I work in.
        </h1>
        <p className="hero-in hero-in-delay-3 mt-5 max-w-2xl text-body text-stone">
          These properties are shown to illustrate the market — they are not live
          MLS listings. When you are ready to search in earnest, we will do that
          together.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {listings.map((listing, index) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              className={`rise-${(index % 3) + 2}`}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
