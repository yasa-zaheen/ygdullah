import type { Metadata } from "next";
import { Home, Key, HelpCircle } from "lucide-react";
import { agent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call, email, or visit Abdullah Mumtaz with Team ROVI in Bradenton, Florida.",
};

const fieldClass =
  "min-h-12 w-full rounded-md border border-hairline bg-surface px-4 text-body-sm text-ink";

const intentOptions = [
  { value: "sell", label: "Sell", icon: Home },
  { value: "buy", label: "Buy", icon: Key },
  { value: "other", label: "Other", icon: HelpCircle },
] as const;

export default function ContactPage() {
  return (
    <main id="main" className="bg-canvas">
      <section className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-8 md:pt-24">
        <p className="hero-in text-eyebrow text-ash uppercase">Contact</p>
        <h1 className="hero-in hero-in-delay-2 font-display mt-4 max-w-3xl text-[2.8rem] leading-[1.05] font-light text-ink md:text-heading-1">
          Tell me where you want to land.
        </h1>
        <p className="hero-in hero-in-delay-3 mt-5 max-w-xl text-body text-stone">
          A short note is enough. I will follow up by phone or email — no
          hard sell, no automated drip.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-12 md:px-8 md:pb-28">
        <div className="rise space-y-8 md:col-span-5">
          <div>
            <p className="text-eyebrow text-ash uppercase">Phone</p>
            <a
              href={agent.phoneHref}
              className="mt-2 inline-flex min-h-11 cursor-pointer items-center text-title font-normal text-ink transition-opacity duration-200 hover:opacity-70"
            >
              {agent.phone}
            </a>
          </div>
          <div>
            <p className="text-eyebrow text-ash uppercase">Email</p>
            <a
              href={`mailto:${agent.email}`}
              className="mt-2 inline-flex min-h-11 cursor-pointer items-center text-body text-ink transition-opacity duration-200 hover:opacity-70"
            >
              {agent.email}
            </a>
          </div>
          <div>
            <p className="text-eyebrow text-ash uppercase">Office</p>
            <p className="mt-2 text-body-sm text-stone">
              {agent.team}
              <br />
              {agent.office}
              <br />
              {agent.city}
            </p>
          </div>
        </div>

        <form
          className="hover-lift rise rise-2 rounded-lg border border-hairline bg-surface p-6 md:col-span-7 md:p-8"
          action={`mailto:${agent.email}`}
          method="post"
          encType="text/plain"
        >
          {/* Intent radio buttons */}
          <fieldset className="mb-6">
            <legend className="mb-3 block text-caption text-stone">
              I&apos;m looking to…
            </legend>
            <div className="flex gap-3">
              {intentOptions.map((option) => (
                <label
                  key={option.value}
                  className="group relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-3 text-body-sm text-ink transition-all duration-200 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary hover:border-stone/40"
                >
                  <input
                    type="radio"
                    name="intent"
                    value={option.value}
                    className="sr-only"
                    defaultChecked={option.value === "buy"}
                  />
                  <option.icon
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0"
                  />
                  <span className="font-medium">{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-1">
              <span className="mb-1.5 block text-caption text-stone">Name</span>
              <input className={fieldClass} name="name" autoComplete="name" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-caption text-stone">
                Phone
              </span>
              <input
                className={fieldClass}
                name="phone"
                type="tel"
                autoComplete="tel"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-caption text-stone">
                Email
              </span>
              <input
                className={fieldClass}
                name="email"
                type="email"
                autoComplete="email"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-caption text-stone">
                How can I help?
              </span>
              <textarea
                className={`${fieldClass} min-h-32 py-3`}
                name="message"
                rows={5}
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-button text-on-primary transition-opacity duration-200 hover:opacity-90"
          >
            Email Abdullah
          </button>
          <p className="mt-3 text-caption text-mute">
            Opens your email app. You can also call or write directly.
          </p>
        </form>
      </section>
    </main>
  );
}
