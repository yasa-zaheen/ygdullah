import Link from "next/link";

export function SearchPanel({ variant = "hero" }: { variant?: "hero" | "page" }) {
  const fieldClass =
    variant === "hero"
      ? "min-h-12 w-full rounded-md border border-surface/40 bg-surface/35 px-4 text-body-sm text-ink backdrop-blur-sm"
      : "min-h-12 w-full rounded-md border border-hairline bg-surface px-4 text-body-sm text-ink";
  const wrapped =
    variant === "hero"
      ? "liquid-glass-panel rounded-lg p-5 md:p-6"
      : "rounded-lg border border-hairline bg-surface p-5 md:p-6";

  return (
    <form
      action="/listings"
      className={wrapped}
      aria-label="Home search preview"
    >
      <p className="text-eyebrow text-ash uppercase">Search homes</p>
      <p className="mt-1 text-caption text-mute">
        Tampa, Bradenton, and the Gulf Coast. Sample homes for this site.
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-4">
        <label className="block">
          <span className="mb-1.5 block text-caption text-stone">Location</span>
          <input
            className={fieldClass}
            name="location"
            placeholder="Tampa, Bradenton…"
            readOnly
            defaultValue="Tampa Bay"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-caption text-stone">Type</span>
          <select className={`${fieldClass} cursor-pointer appearance-none`} name="type" defaultValue="buy">
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
            <option value="relocate">Relocate</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-caption text-stone">Price</span>
          <select className={`${fieldClass} cursor-pointer appearance-none`} name="price" defaultValue="any">
            <option value="any">Any price</option>
            <option value="400">Up to $400k</option>
            <option value="650">Up to $650k</option>
            <option value="900">Up to $900k</option>
          </select>
        </label>
        <div className="flex items-end">
          <Link
            href="/listings"
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-primary px-5 text-button text-on-primary transition-opacity duration-200 hover:opacity-90"
          >
            View sample homes
          </Link>
        </div>
      </div>
    </form>
  );
}
