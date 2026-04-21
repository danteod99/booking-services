import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, MapPin, Phone, Clock, Check, Share2, Heart } from 'lucide-react';
import { getVenueBySlug } from '@/lib/queries';
import { formatPrice, formatDuration, DAY_NAMES_ES, priceLevelLabel } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function VenuePage({ params }: { params: { slug: string } }) {
  const { venue, services, reviews, hours } = await getVenueBySlug(params.slug);

  if (!venue) notFound();

  const today = new Date().getDay();
  const todayHours = hours.find((h) => h.day_of_week === today);

  return (
    <>
      {/* Galería */}
      <section className="container-fresh pt-6">
        <div className="grid grid-cols-4 gap-2 overflow-hidden rounded-2xl">
          <div className="col-span-4 sm:col-span-2 sm:row-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={venue.cover_url ?? ''} alt={venue.name} className="aspect-[4/3] h-full w-full object-cover" />
          </div>
          {venue.gallery.slice(0, 4).map((src, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img key={i} src={src} alt="" className="hidden aspect-square h-full w-full object-cover sm:block" />
          ))}
        </div>
      </section>

      <section className="container-fresh mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
        {/* Columna principal */}
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              {venue.categories?.name ? (
                <p className="text-sm font-medium uppercase tracking-wide text-brand-700">{venue.categories.name}</p>
              ) : null}
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl">{venue.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ink/70">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <strong className="text-ink">{venue.rating.toFixed(1)}</strong>
                  <span className="text-ink/60">({venue.review_count} reseñas)</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {venue.city}</span>
                <span>•</span>
                <span>{priceLevelLabel(venue.price_level)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn-secondary !py-2 !px-3"><Heart className="h-4 w-4" /> Guardar</button>
              <button className="btn-secondary !py-2 !px-3"><Share2 className="h-4 w-4" /> Compartir</button>
            </div>
          </div>

          {venue.description ? (
            <p className="mt-6 max-w-2xl text-base text-ink/75">{venue.description}</p>
          ) : null}

          {/* Servicios */}
          <div className="mt-10">
            <h2 className="text-xl font-bold">Servicios</h2>
            <ul className="mt-4 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white">
              {services.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">{s.name}</h3>
                    {s.description ? (
                      <p className="mt-0.5 line-clamp-1 text-sm text-ink/60">{s.description}</p>
                    ) : null}
                    <p className="mt-1 text-xs text-ink/50">{formatDuration(s.duration_min)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">{formatPrice(s.price_cents, s.currency)}</span>
                    <Link href={`/booking/${venue.slug}/${s.id}`} className="btn-primary !py-2 !px-4 text-sm">
                      Reservar
                    </Link>
                  </div>
                </li>
              ))}
              {services.length === 0 ? (
                <li className="p-6 text-sm text-ink/60">Aún no hay servicios publicados.</li>
              ) : null}
            </ul>
          </div>

          {/* Comodidades */}
          {venue.amenities.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xl font-bold">Comodidades</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {venue.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white p-3 text-sm">
                    <Check className="h-4 w-4 text-brand-600" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Horarios */}
          <div className="mt-10">
            <h2 className="text-xl font-bold">Horarios</h2>
            <table className="mt-4 w-full max-w-md overflow-hidden rounded-2xl border border-ink/10 bg-white text-sm">
              <tbody>
                {DAY_NAMES_ES.map((day, idx) => {
                  const h = hours.find((x) => x.day_of_week === idx);
                  const isToday = idx === today;
                  const closed = !h || h.is_closed || !h.opens_at || !h.closes_at;
                  return (
                    <tr key={day} className={isToday ? 'bg-brand-50/50 font-medium' : ''}>
                      <td className="px-4 py-2">{day}{isToday && <span className="ml-2 text-xs text-brand-700">Hoy</span>}</td>
                      <td className="px-4 py-2 text-right text-ink/70">
                        {closed ? 'Cerrado' : `${h!.opens_at!.slice(0,5)} – ${h!.closes_at!.slice(0,5)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Reseñas */}
          <div className="mt-10">
            <h2 className="text-xl font-bold">Reseñas</h2>
            <div className="mt-4 space-y-4">
              {reviews.map((r) => (
                <article key={r.id} className="rounded-2xl border border-ink/10 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
                        {r.author_name.slice(0,1)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{r.author_name}</p>
                        <p className="text-xs text-ink/50">{new Date(r.created_at).toLocaleDateString('es-ES')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-ink/20'}`} />
                      ))}
                    </div>
                  </div>
                  {r.comment ? <p className="mt-3 text-sm text-ink/80">{r.comment}</p> : null}
                </article>
              ))}
              {reviews.length === 0 ? (
                <p className="text-sm text-ink/60">Sé el primero en dejar una reseña.</p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Sidebar sticky */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card">
            <div className="p-5">
              <h3 className="text-lg font-bold">Reserva al instante</h3>
              <p className="mt-1 text-sm text-ink/60">Confirmación inmediata • Cancelación gratuita</p>

              {todayHours ? (
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-brand-600" />
                  {todayHours.is_closed || !todayHours.opens_at
                    ? <span>Cerrado hoy</span>
                    : <span>Hoy abierto {todayHours.opens_at.slice(0,5)} – {todayHours.closes_at!.slice(0,5)}</span>}
                </div>
              ) : null}

              {venue.address ? (
                <div className="mt-2 flex items-start gap-2 text-sm text-ink/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink/50" /> {venue.address}
                </div>
              ) : null}

              {venue.phone ? (
                <div className="mt-2 flex items-center gap-2 text-sm text-ink/70">
                  <Phone className="h-4 w-4 text-ink/50" /> {venue.phone}
                </div>
              ) : null}

              {services[0] ? (
                <Link
                  href={`/booking/${venue.slug}/${services[0].id}`}
                  className="btn-primary mt-5 w-full"
                >
                  Reservar ahora
                </Link>
              ) : null}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
