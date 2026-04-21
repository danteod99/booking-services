import Link from 'next/link';
import { Star, MapPin } from 'lucide-react';
import type { VenueWithCategory } from '@/lib/types';
import { priceLevelLabel } from '@/lib/utils';

export default function VenueCard({ venue }: { venue: VenueWithCategory }) {
  return (
    <Link
      href={`/venue/${venue.slug}`}
      className="group block overflow-hidden rounded-2xl border border-ink/5 bg-white transition hover:shadow-card"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/5">
        {venue.cover_url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={venue.cover_url}
            alt={venue.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink shadow">
          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
          {venue.rating.toFixed(1)}
          <span className="font-normal text-ink/60">({venue.review_count})</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-base font-semibold text-ink">{venue.name}</h3>
          <span className="text-xs font-semibold text-ink/60">{priceLevelLabel(venue.price_level)}</span>
        </div>
        {venue.categories?.name ? (
          <p className="mt-1 text-xs text-ink/60">{venue.categories.name}</p>
        ) : null}
        <div className="mt-2 flex items-center gap-1 text-xs text-ink/60">
          <MapPin className="h-3.5 w-3.5" />
          <span className="truncate">{venue.city}</span>
        </div>
      </div>
    </Link>
  );
}
