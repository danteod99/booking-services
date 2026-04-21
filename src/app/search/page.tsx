import Link from 'next/link';
import { MapPin, SlidersHorizontal } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import VenueCard from '@/components/VenueCard';
import { getCategories, searchVenues } from '@/lib/queries';

export const dynamic = 'force-dynamic';

type SearchParams = {
  q?: string;
  city?: string;
  category?: string;
};

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const [categories, results] = await Promise.all([
    getCategories(),
    searchVenues(searchParams),
  ]);

  const active = categories.find((c) => c.slug === searchParams.category);

  return (
    <>
      <section className="border-b border-ink/5 bg-white">
        <div className="container-fresh py-6">
          <SearchBar defaultQ={searchParams.q} defaultCity={searchParams.city} size="md" />
        </div>

        <div className="container-fresh flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
          <Link
            href="/search"
            className={`chip whitespace-nowrap ${!searchParams.category ? 'border-ink bg-ink text-white' : ''}`}
          >
            Todo
          </Link>
          {categories.map((c) => {
            const activeCat = searchParams.category === c.slug;
            const qs = new URLSearchParams();
            if (searchParams.q) qs.set('q', searchParams.q);
            if (searchParams.city) qs.set('city', searchParams.city);
            qs.set('category', c.slug);
            return (
              <Link
                key={c.id}
                href={`/search?${qs.toString()}`}
                className={`chip whitespace-nowrap ${activeCat ? 'border-ink bg-ink text-white' : ''}`}
              >
                {c.name}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-fresh pt-6">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              {active?.name ?? 'Todos los servicios'}
              {searchParams.city ? <span className="text-ink/60"> en {searchParams.city}</span> : null}
            </h1>
            <p className="text-sm text-ink/60">
              {results.length} {results.length === 1 ? 'resultado' : 'resultados'} encontrados
              {searchParams.q ? <> para «{searchParams.q}»</> : null}
            </p>
          </div>
          <button className="btn-secondary !py-2 !px-3 text-sm">
            <SlidersHorizontal className="h-4 w-4" /> Filtros
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            {results.length === 0 ? (
              <EmptyState query={searchParams.q ?? ''} city={searchParams.city ?? ''} />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((v) => <VenueCard key={v.id} venue={v} />)}
              </div>
            )}
          </div>

          {/* Panel mapa placeholder */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-ink/10 bg-ink/5">
              <div className="aspect-square w-full bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200')] bg-cover bg-center" />
              <div className="flex items-center gap-2 bg-white p-4 text-sm text-ink/70">
                <MapPin className="h-4 w-4 text-brand-600" />
                Vista de mapa (demo) — integra Mapbox o Google Maps aquí.
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function EmptyState({ query, city }: { query: string; city: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-ink/20 p-14 text-center">
      <h3 className="text-lg font-semibold">Sin resultados</h3>
      <p className="mt-2 max-w-md text-sm text-ink/60">
        No hemos encontrado salones {query ? <>para «{query}»</> : null} {city ? <>en {city}</> : null}.
        Prueba con otra palabra clave o cambia la ubicación.
      </p>
      <Link href="/search" className="btn-primary mt-5">Ver todos</Link>
    </div>
  );
}
