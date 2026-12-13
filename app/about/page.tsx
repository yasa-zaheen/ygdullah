import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/abdullah-mumtaz.png";
import { agent, processSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Abdullah Mumtaz, REALTOR® with Team ROVI. Trust-first representation for buyers, sellers, and relocating families.",
};

export default function AboutPage() {
  return (
    <main id="main" className="bg-canvas">
      <section className="mx-auto max-w-7xl px-5 pt-16 pb-12 md:px-8 md:pt-24">
        <p className="hero-in text-eyebrow text-ash uppercase">About</p>
        <h1 className="hero-in hero-in-delay-2 font-display mt-4 max-w-3xl text-[2.8rem] leading-[1.05] font-light text-ink md:text-heading-1">
          A calm advocate for the biggest decision in the room.
        </h1>
        <p className="hero-in hero-in-delay-3 mt-5 max-w-xl text-body text-stone">
          {agent.tagline}
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-12 md:px-8 md:pb-28">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-grey md:col-span-5">
          <Image
            src={portrait}
            alt="Portrait of Abdullah Mumtaz"
            fill
            placeholder="blur"
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
            className="media-in object-cover object-[center_15%]"
          />
        </div>
        <div className="rise md:col-span-6 md:col-start-7 md:pt-6">
          <p className="text-body text-stone">
            Trust is the foundation of every great real estate experience. My
            goal has never been to pressure people into buying or selling a
            home. Instead, I focus on building lasting relationships, giving
            honest advice, and helping my clients make decisions they can feel
            confident about long after closing.
          </p>
          <p className="mt-5 text-body text-stone">
            Sometimes that means telling someone to move forward. Other times,
            it means telling them to wait or walk away. Either way, my
            responsibility is to put the client first.
          </p>
          <p className="mt-5 text-body-sm text-stone">
            Abdullah has been with {agent.team} since 2023, with {agent.sales}{" "}
            closed sales. He is licensed in {agent.licensed}.
          </p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-eyebrow text-ash uppercase">Languages</dt>
              <dd className="mt-2 text-body-sm text-ink">
                {agent.languages.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow text-ash uppercase">Specialties</dt>
              <dd className="mt-2 text-body-sm text-ink">
                {agent.specialties.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow text-ash uppercase">License</dt>
              <dd className="mt-2 text-body-sm text-ink">
                {agent.license}
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow text-ash uppercase">Based in</dt>
              <dd className="mt-2 text-body-sm text-ink">
                {agent.city}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-hairline">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="rise text-eyebrow text-ash uppercase">How we work</p>
          <h2 className="rise rise-2 font-display mt-4 max-w-2xl text-[2.2rem] leading-tight font-light md:text-heading-2">
            Strategy before square footage.
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-2">
            {processSteps.map((step, index) => (
              <li
                key={step.number}
                className={`rise rise-${(index % 3) + 2} relative border-t border-hairline pt-8`}
              >
                <span className="line-grow absolute inset-x-0 top-0 h-px bg-gold/40" />
                <p className="text-caption tracking-[0.16em] text-gold uppercase">
                  {step.number}
                </p>
                <h3 className="font-display mt-3 text-[1.7rem] font-light">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-md text-body-sm text-stone">{step.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/contact"
            className="rise mt-14 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-button text-on-primary transition-opacity duration-200 hover:opacity-90"
          >
            Start a conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
