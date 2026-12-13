import Link from "next/link";
import { agent, nav } from "@/lib/site";
import { EqualHousingIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-ink-band-soft text-on-dark">
      <div className="rise mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-title font-light">{agent.name}</p>
          <p className="mt-2 text-caption tracking-[0.14em] text-mute uppercase">
            {agent.title} · {agent.team}
          </p>
          <p className="mt-6 max-w-sm text-body-sm text-mute">
            Helping families buy, sell, and relocate across Tampa Bay and the
            Gulf Coast with honest advice and a calm process.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-eyebrow text-mute uppercase">Explore</p>
          <ul className="mt-4 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="cursor-pointer text-body-sm text-on-dark transition-opacity duration-200 hover:opacity-70"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-eyebrow text-mute uppercase">Office</p>
          <address className="mt-4 not-italic text-body-sm text-on-dark">
            {agent.office}
            <br />
            {agent.city}
          </address>
          <p className="mt-4">
            <a
              href={agent.phoneHref}
              className="cursor-pointer text-body-sm transition-opacity duration-200 hover:opacity-70"
            >
              {agent.phone}
            </a>
            <br />
            <a
              href={`mailto:${agent.email}`}
              className="cursor-pointer text-body-sm transition-opacity duration-200 hover:opacity-70"
            >
              {agent.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 md:flex-row md:items-start md:justify-between md:px-8">
          <div className="flex gap-3 text-mute">
            <EqualHousingIcon className="mt-0.5 shrink-0" />
            <p className="max-w-3xl text-caption leading-relaxed">
              {agent.brokerage} Equal Housing Opportunity. Sample homes on this
              site are illustrative and are not live MLS listings.
            </p>
          </div>
          <p className="shrink-0 text-caption text-mute">
            © 2026 {agent.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
