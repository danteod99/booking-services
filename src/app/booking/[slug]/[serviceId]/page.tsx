import { notFound } from 'next/navigation';
import BookingForm from '@/components/BookingForm';
import { getServiceWithVenue } from '@/lib/queries';
import { formatDuration, formatPrice } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function BookingPage({
  params,
}: {
  params: { slug: string; serviceId: string };
}) {
  const { venue, service } = await getServiceWithVenue(params.slug, params.serviceId);

  if (!venue || !service) notFound();

  return (
    <section className="container-fresh py-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Confirma tu reserva</h1>
          <p className="mt-2 text-ink/60">
            Completa tus datos para reservar en <strong className="text-ink">{venue.name}</strong>.
          </p>

          <BookingForm venueId={venue.id} venueSlug={venue.slug} serviceId={service.id} />
        </div>

        <aside className="h-fit rounded-2xl border border-ink/10 bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/60">Resumen</h2>
          <div className="mt-3 flex items-center gap-3">
            {venue.cover_url ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={venue.cover_url} alt={venue.name} className="h-16 w-16 rounded-xl object-cover" />
            ) : null}
            <div>
              <p className="font-semibold">{venue.name}</p>
              <p className="text-sm text-ink/60">{venue.city}</p>
            </div>
          </div>

          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ink/60">Servicio</dt><dd className="font-medium">{service.name}</dd></div>
            <div className="flex justify-between"><dt className="text-ink/60">Duración</dt><dd>{formatDuration(service.duration_min)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink/60">Precio</dt><dd className="text-base font-bold">{formatPrice(service.price_cents, service.currency)}</dd></div>
          </dl>

          <p className="mt-5 rounded-xl bg-brand-50 px-3 py-2 text-xs text-brand-800">
            Confirmación inmediata • Cancelación gratuita hasta 24h antes.
          </p>
        </aside>
      </div>
    </section>
  );
}
