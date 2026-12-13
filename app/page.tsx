import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/abdullah-mumtaz.png";
import { ArrowIcon } from "@/components/icons";
import { CountUp } from "@/components/count-up";
import { HeroCarousel } from "@/components/hero-carousel";
import { ListingCard } from "@/components/listing-card";
import { ParallaxLayer } from "@/components/parallax";
import { RemotePhoto } from "@/components/remote-photo";
import { ScrollVideo } from "@/components/scroll-video";
import {
  agent,
  communities,
  heroSlides,
  images,
  listings,
  processSteps,
  reviews,
  storyChapters,
  storyVideo,
} from "@/lib/site";

export default function Home() {
  const featured = listings.slice(0, 6);

  return (
    <main id="main">
      <HeroCarousel slides={heroSlides}>
        <div className="mx-auto flex h-full min-h-[calc(100svh-5.5rem)] max-w-7xl flex-col justify-end px-5 pb-24 pt-16 md:px-8 md:pb-28">
          <p className="hero-in text-eyebrow text-on-dark/80 uppercase">
            {agent.title} · {agent.marketLine}
          </p>
          <h1 className="hero-in hero-in-delay-2 font-display mt-4 max-w-4xl text-[2.7rem] leading-[1.05] font-light text-on-dark md:text-heading-1 lg:text-display-2">
            More than a home. A move that matters.
          </h1>
          <p className="hero-in hero-in-delay-3 font-display mt-6 max-w-xl text-lead text-on-dark/85">
            Honest advice for buyers, sellers, and families on the move — without
            the pressure.
          </p>
        </div>
      </HeroCarousel>

      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-4 md:px-8 md:py-16">
          {[
            { value: "$10M+", label: "In sales" },
            { value: agent.rating, label: `Zillow from ${agent.reviewCount} reviews` },
            { value: agent.years, label: "Years with Team ROVI" },
          ].map((stat, index) => (
            <div key={stat.label} className={`rise rise-${index + 1}`}>
              <p className="font-display text-heading-2 font-light text-ink">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-1 text-caption tracking-[0.08em] text-ash uppercase">
                {stat.label}
              </p>
            </div>
          ))}
          {/* Highlighted stat */}
          <div className="rise rise-4 rounded-lg bg-primary px-5 py-4 text-center md:text-left">
            <p className="font-display text-heading-2 font-light text-on-primary">
              Top 1%
            </p>
            <p className="mt-1 text-caption tracking-[0.08em] text-on-primary/80 uppercase">
              Of Realtors in USA · Zillow
            </p>
          </div>
        </div>
      </section>

      {/* Scroll-scrub video storytelling */}
      <ScrollVideo
        src={storyVideo.src}
        poster={storyVideo.poster}
        chapters={storyChapters.map((ch) => ({
          progress: ch.progress,
          content: (
            <div className="text-on-dark">
              <h2 className="font-display text-[2.8rem] leading-[1.08] font-light md:text-display-2 lg:text-display">
                {ch.headline}
              </h2>
              <p className="font-display mx-auto mt-5 max-w-xl text-lead text-on-dark/80">
                {ch.subline}
              </p>
              {ch.cta && (
                <Link
                  href="/contact"
                  className="mt-10 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-7 text-button text-on-primary transition-opacity duration-200 hover:opacity-90"
                >
                  Start a conversation
                </Link>
              )}
            </div>
          ),
        }))}
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
        <div className="rise rise-left">
          <p className="text-eyebrow text-ash uppercase">The approach</p>
          <h2 className="font-display mt-4 text-[2.2rem] leading-tight font-light text-ink md:text-heading-2">
            You don’t need hype. You need someone who will tell you the truth.
          </h2>
          <p className="mt-6 max-w-lg text-body text-stone">
            Trust is the foundation of every great real estate experience. My
            goal has never been to pressure people into buying or selling a
            home. I focus on lasting relationships, honest advice, and decisions
            you can feel confident about long after closing.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex min-h-12 cursor-pointer items-center gap-2 text-button text-stone transition-opacity duration-200 hover:opacity-70"
          >
            More about Abdullah
            <ArrowIcon />
          </Link>
        </div>
        <div className="rise rise-right relative aspect-[4/5] overflow-hidden rounded-lg md:aspect-[5/6]">
          <ParallaxLayer
            strength={2.1}
            className="absolute inset-x-0 -top-[30%] h-[160%]"
          >
            <RemotePhoto
              src={images.lifestyle}
              alt="Sunlit living room with a dining table"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </ParallaxLayer>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="rise text-eyebrow text-ash uppercase">How I can help</p>
          <h2 className="rise rise-2 font-display mt-4 max-w-2xl text-[2.2rem] leading-tight font-light md:text-heading-2">
            Buy, sell, or land somewhere new — with a plan that stays calm.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Buying",
                body: "A clear search, honest notes on what to walk away from, and advocacy from showing to keys.",
              },
              {
                title: "Selling",
                body: "Pricing, preparation, and positioning built around the next move — not a rushed listing date.",
              },
              {
                title: "Relocation",
                body: "Tampa Bay, the Gulf Coast, or further afield. One timeline that works on both ends of the move.",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={`hover-lift rise ${index === 0 ? "rise-left" : index === 2 ? "rise-right" : ""} rise-${index + 2} rounded-lg border border-hairline bg-canvas p-8`}
              >
                <h3 className="font-display text-[1.7rem] font-light text-ink">
                  {item.title}
                </h3>
                <p className="mt-4 text-body-sm text-stone">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="rise rise-left flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow text-ash uppercase">Featured homes</p>
            <h2 className="font-display mt-4 text-[2.2rem] leading-tight font-light md:text-heading-2">
              A quiet look at the market
            </h2>
            <p className="mt-3 max-w-xl text-body-sm text-stone">
              Sample homes in the towns Abdullah serves. These are illustrative,
              not live MLS inventory.
            </p>
          </div>
          <Link
            href="/listings"
            className="inline-flex min-h-12 cursor-pointer items-center gap-2 text-button text-stone transition-opacity duration-200 hover:opacity-70"
          >
            All sample listings
            <ArrowIcon />
          </Link>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((listing, index) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              className={`rise-${(index % 3) + 2}`}
            />
          ))}
        </div>
      </section>

      <section className="bg-espresso text-on-dark">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="rise text-eyebrow text-gold-pale uppercase">Communities</p>
          <h2 className="rise font-display mt-4 max-w-2xl text-[2.2rem] leading-tight font-light md:text-heading-2">
            Every town here lives a little differently.
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((place, index) => (
              <article
                key={place.name}
                className={`group rise rise-${(index % 3) + 2} relative isolate overflow-hidden rounded-lg`}
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-ink-band-soft">
                  <RemotePhoto
                    src={place.image}
                    alt={`${place.name} in ${agent.marketLine}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="media-in object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-[1.7rem] font-light">{place.name}</h3>
                  <p className="mt-1 text-caption text-on-dark/80">{place.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="rise text-eyebrow text-ash uppercase">The process</p>
        <h2 className="rise font-display mt-4 max-w-2xl text-[2.2rem] leading-tight font-light md:text-heading-2">
          A good sale is planned, step by step.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <li
              key={step.number}
              className={`rise ${index % 2 === 0 ? "rise-left" : "rise-right"} rise-${(index % 3) + 2} relative border-t border-hairline pt-8`}
            >
              <span className="line-grow absolute inset-x-0 top-0 h-px bg-gold/40" />
              <p className="text-caption tracking-[0.16em] text-gold uppercase">
                {step.number}
              </p>
              <h3 className="font-display mt-3 text-[1.7rem] font-light text-ink">
                {step.title}
              </h3>
              <p className="mt-3 max-w-md text-body-sm text-stone">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-grey md:col-span-5">
            <Image
              src={portrait}
              alt="Portrait of Abdullah Mumtaz"
              fill
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 40vw"
              className="media-in object-cover object-[center_15%]"
            />
          </div>
          <div className="rise rise-right md:col-span-6 md:col-start-7">
            <p className="text-eyebrow text-ash uppercase">Your agent</p>
            <h2 className="font-display mt-4 text-[2.2rem] leading-tight font-light md:text-heading-2">
              {agent.name}
            </h2>
            <p className="mt-2 text-body-sm text-stone">
              {agent.title} with {agent.team}
            </p>
            <p className="mt-6 text-body text-stone">{agent.tagline}</p>
            <p className="mt-4 text-body-sm text-stone">
              Speaks {agent.languages.join(", ")}. Licensed in {agent.licensed}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {agent.specialties.map((item) => (
                <span
                  key={item}
                  className="inline-flex min-h-11 items-center rounded-full border border-stone px-4 text-caption tracking-[0.06em] text-stone uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-10 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-stone px-6 text-button text-on-stone transition-opacity duration-200 hover:opacity-90"
            >
              Work with Abdullah
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="rise text-eyebrow text-ash uppercase">Client words</p>
        <h2 className="rise rise-2 font-display mt-4 text-[2.2rem] leading-tight font-light md:text-heading-2">
          5.0 on Zillow, from people who stayed.
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {reviews.map((review, index) => (
            <blockquote
              key={review.name}
              className={`hover-lift rise rise-${(index % 3) + 2} rounded-lg border border-hairline bg-surface p-8`}
            >
              <p className="font-display text-[1.25rem] leading-relaxed font-light text-ink italic">
                “{review.quote}”
              </p>
              <footer className="mt-6 text-caption tracking-[0.08em] text-ash uppercase">
                {review.name} · {review.place}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-ink-band text-on-dark">
        <div className="rise mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="text-eyebrow text-mute uppercase">Let’s talk</p>
          <h2 className="font-display mt-4 max-w-3xl text-[2.4rem] leading-tight font-light md:text-heading-1">
            A no-pressure conversation about your next move.
          </h2>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={agent.phoneHref}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-button text-on-primary transition-opacity duration-200 hover:opacity-90"
            >
              Call {agent.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-canvas px-6 text-button text-stone transition-opacity duration-200 hover:opacity-90"
            >
              Send a note
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
