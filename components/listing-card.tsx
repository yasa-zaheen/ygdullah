import { RemotePhoto } from "./remote-photo";
import type { Listing } from "@/lib/site";

export function ListingCard({
  listing,
  className = "",
}: {
  listing: Listing;
  className?: string;
}) {
  return (
    <article className={`hover-lift group rise ${className}`.trim()}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-grey">
        <RemotePhoto
          src={listing.image}
          alt={`${listing.address} in ${listing.city}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="media-in object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
      </div>
      <div className="pt-5">
        <p className="text-caption tracking-[0.12em] text-ash uppercase">
          {listing.type} · Sample home
        </p>
        <h3 className="font-display mt-2 text-[1.65rem] leading-tight font-light text-ink">
          {listing.price}
        </h3>
        <p className="mt-1 text-body-sm text-stone">
          {listing.address}
          <br />
          {listing.city}
        </p>
        <p className="mt-3 text-caption text-ash">
          {listing.beds} bd · {listing.baths} ba · {listing.sqft} sq ft
        </p>
      </div>
    </article>
  );
}
