import Link from 'next/link';
import { Star, ShieldCheck, Clock, Heart, ArrowRight } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import CategoryGrid from '@/components/CategoryGrid';
import VenueCard from '@/components/VenueCard';
import { getCategories, getFeaturedVenues } from '@/lib/queries';

export const dynamic = 'force-dynamic';

const CITIES = [
  { name: 'Madrid',    img: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800' },
  { name: 'Barcelona', img: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800' },
  { name: 'Valencia',  img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=800' },
  { name: 'Sevilla',   img: 'https://images.unsplash.com/photo-1558370781-d6196949e317?w=800' },
  { name: 'Bilbao',    img: 'https://images.unsplash.com/photo-1558642891-54be180ea339?w=800' },
  { name: 'Málaga',    img: 'https://images.unsplash.com/photo-1598715685267-0f45367d8071?w=800' },
];

export default async function Home() {
  const [categories, featured] = await Promise.all([getCategories(), getFeaturedVenues(8)]);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
        <div className="container-fresh pt-10 pb-14 md:pt-20 md:pb-20">
          <div className="max-w-3xl">
            <span className="chip bg-white">
              <Heart className="h-3.5 w-3.5 text-brand-600" /> Reserva en 60 segundos
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl">
              Reserva belleza y bienestar cerca de ti
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-ink/70">
              Descubre y reserva en más de 100.000 salones de peluquería, barbería, uñas, spa y estética.
              Sin llamadas, sin esperas — al instante.
            </p>
          </div>

          <div className="mt-8">
            <SearchBar />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-ink/60">
            <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-brand-600" /> Reserva gratis y sin comisiones</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-brand-600" /> Confirmación inmediata</span>
            <span className="flex items-center gap-1"><Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> +70M reseñas verificadas</span>
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="container-fresh pt-4">
        <header className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Busca por categoría</h2>
            <p className="text-sm text-ink/60">Elige el tipo de servicio que necesitas hoy</p>
          </div>
          <Link href="/search" className="hidden text-sm font-semibold text-brand-700 hover:underline md:inline">Ver todo</Link>
        </header>
        <CategoryGrid categories={categories} />
      </section>

      {/* VENUES DESTACADOS */}
      <section className="container-fresh mt-16">
        <header className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Recomendados para ti</h2>
            <p className="text-sm text-ink/60">Los salones mejor valorados esta semana</p>
          </div>
          <Link href="/search" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
            Ver todos <ArrowRight className="h-4 w-4" />
          </Link>
        </header>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((v) => <VenueCard key={v.id} venue={v} />)}
        </div>
      </section>

      {/* CIUDADES */}
      <section className="container-fresh mt-20">
        <header className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Ciudades populares</h2>
            <p className="text-sm text-ink/60">Explora salones donde lo necesites</p>
          </div>
        </header>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CITIES.map((c) => (
            <Link
              key={c.name}
              href={`/search?city=${encodeURIComponent(c.name)}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
              <span className="absolute bottom-3 left-3 text-lg font-semibold text-white">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="container-fresh mt-20">
        <div className="grid gap-6 md:grid-cols-3">
          <Benefit
            icon={<Clock className="h-6 w-6" />}
            title="Reserva 24/7"
            text="Agenda cuando quieras, incluso fuera de horario."
          />
          <Benefit
            icon={<ShieldCheck className="h-6 w-6" />}
            title="Sin sorpresas"
            text="Precios claros y confirmación inmediata."
          />
          <Benefit
            icon={<Star className="h-6 w-6" />}
            title="Los mejores profesionales"
            text="Opiniones verificadas de clientes reales."
          />
        </div>
      </section>

      {/* CTA NEGOCIOS */}
      <section className="container-fresh mt-20">
        <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-14">
          <div className="relative z-10 grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">¿Tienes un negocio de belleza?</h2>
              <p className="mt-3 max-w-md text-white/70">
                Únete a miles de profesionales que crecen con BookingServices.
                Software de calendario, pagos y marketing — en un solo lugar.
              </p>
              <div className="mt-6 flex gap-3">
                <Link href="/for-business" className="btn-primary bg-white !text-ink hover:bg-white/90">Quiero saber más</Link>
                <Link href="#" className="btn-secondary !bg-white/10 !text-white !border-white/15 hover:!bg-white/20">Ver demo</Link>
              </div>
            </div>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=1200"
                alt="Software para salones"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
        </div>
      </section>
    </>
  );
}

function Benefit({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">{icon}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-ink/60">{text}</p>
    </div>
  );
}
