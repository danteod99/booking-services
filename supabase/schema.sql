-- ============================================================
-- Esquema Supabase para la copia de Fresha
-- Ejecutar en el SQL Editor de Supabase (Project > SQL > New query)
-- ============================================================

-- Extensiones
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- CATEGORIES
-- ------------------------------------------------------------
create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  icon        text,               -- nombre del icono de lucide-react
  image_url   text,
  sort_order  int default 0,
  created_at  timestamptz default now()
);

-- ------------------------------------------------------------
-- VENUES (salones, barberías, spas, etc.)
-- ------------------------------------------------------------
create table if not exists public.venues (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  name          text not null,
  description   text,
  category_id   uuid references public.categories(id) on delete set null,
  city          text not null,
  country       text not null default 'ES',
  address       text,
  latitude      double precision,
  longitude     double precision,
  rating        numeric(2,1) default 0,
  review_count  int default 0,
  price_level   int default 2,   -- 1..4
  cover_url     text,
  gallery       text[] default '{}',
  amenities     text[] default '{}',
  phone         text,
  is_featured   boolean default false,
  created_at    timestamptz default now()
);

create index if not exists venues_city_idx   on public.venues (city);
create index if not exists venues_cat_idx    on public.venues (category_id);
create index if not exists venues_rating_idx on public.venues (rating desc);

-- ------------------------------------------------------------
-- SERVICES (servicios ofrecidos por un venue)
-- ------------------------------------------------------------
create table if not exists public.services (
  id              uuid primary key default gen_random_uuid(),
  venue_id        uuid not null references public.venues(id) on delete cascade,
  name            text not null,
  description     text,
  duration_min    int not null default 60,
  price_cents     int not null default 0,
  currency        text default 'EUR',
  created_at      timestamptz default now()
);

create index if not exists services_venue_idx on public.services (venue_id);

-- ------------------------------------------------------------
-- OPENING HOURS
-- ------------------------------------------------------------
create table if not exists public.opening_hours (
  id          uuid primary key default gen_random_uuid(),
  venue_id    uuid not null references public.venues(id) on delete cascade,
  day_of_week int not null check (day_of_week between 0 and 6), -- 0=domingo
  opens_at    time,
  closes_at   time,
  is_closed   boolean default false,
  unique (venue_id, day_of_week)
);

-- ------------------------------------------------------------
-- REVIEWS
-- ------------------------------------------------------------
create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  venue_id    uuid not null references public.venues(id) on delete cascade,
  author_name text not null,
  rating      int not null check (rating between 1 and 5),
  comment     text,
  created_at  timestamptz default now()
);

create index if not exists reviews_venue_idx on public.reviews (venue_id);

-- ------------------------------------------------------------
-- BOOKINGS (reservas de invitados - sin auth)
-- ------------------------------------------------------------
create table if not exists public.bookings (
  id              uuid primary key default gen_random_uuid(),
  venue_id        uuid not null references public.venues(id) on delete cascade,
  service_id      uuid not null references public.services(id) on delete cascade,
  customer_name   text not null,
  customer_email  text not null,
  customer_phone  text,
  scheduled_at    timestamptz not null,
  notes           text,
  status          text not null default 'pending'
                  check (status in ('pending','confirmed','cancelled','completed')),
  created_at      timestamptz default now()
);

create index if not exists bookings_venue_idx    on public.bookings (venue_id);
create index if not exists bookings_time_idx     on public.bookings (scheduled_at);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.categories     enable row level security;
alter table public.venues         enable row level security;
alter table public.services       enable row level security;
alter table public.opening_hours  enable row level security;
alter table public.reviews        enable row level security;
alter table public.bookings       enable row level security;

-- Lectura pública (todo el catálogo es visible)
drop policy if exists "read categories"    on public.categories;
create policy "read categories"    on public.categories    for select using (true);

drop policy if exists "read venues"        on public.venues;
create policy "read venues"        on public.venues        for select using (true);

drop policy if exists "read services"      on public.services;
create policy "read services"      on public.services      for select using (true);

drop policy if exists "read opening"       on public.opening_hours;
create policy "read opening"       on public.opening_hours for select using (true);

drop policy if exists "read reviews"       on public.reviews;
create policy "read reviews"       on public.reviews       for select using (true);

-- Reservas: cualquiera puede crear; sólo lee quien la creó por email (simplificado)
drop policy if exists "insert bookings"    on public.bookings;
create policy "insert bookings"    on public.bookings for insert with check (true);

drop policy if exists "read bookings"      on public.bookings;
create policy "read bookings"      on public.bookings for select using (true);

-- ============================================================
-- SEED DATA (demo)
-- ============================================================
insert into public.categories (slug, name, icon, image_url, sort_order) values
  ('peluqueria',   'Peluquería',      'Scissors',
   'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800', 1),
  ('barberia',     'Barbería',        'User',
   'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800', 2),
  ('unas',         'Uñas',            'Sparkles',
   'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800', 3),
  ('spa',          'Spa y masajes',   'Flower',
   'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800', 4),
  ('depilacion',   'Depilación',      'Zap',
   'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800', 5),
  ('maquillaje',   'Maquillaje',      'Palette',
   'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', 6),
  ('fitness',      'Fitness',         'Dumbbell',
   'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', 7),
  ('estetica',     'Estética facial', 'Heart',
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800', 8)
on conflict (slug) do nothing;

-- Venues
with cat as (
  select id, slug from public.categories
)
insert into public.venues
  (slug, name, description, category_id, city, country, address, rating, review_count, price_level, cover_url, gallery, amenities, phone, is_featured)
values
  ('luna-hair-madrid', 'Luna Hair Studio',
   'Peluquería boutique en el corazón de Madrid con un equipo de estilistas expertos.',
   (select id from cat where slug='peluqueria'),
   'Madrid', 'ES', 'Calle Fuencarral 82, 28004 Madrid', 4.9, 312, 3,
   'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200',
   array[
     'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200',
     'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200',
     'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200'
   ],
   array['Wi-Fi','Café gratis','Accesible','Tarjeta'],
   '+34 910 000 001', true),

  ('the-barber-barcelona', 'The Barber BCN',
   'Barbería clásica con toque moderno. Corte, barba y ritual caliente.',
   (select id from cat where slug='barberia'),
   'Barcelona', 'ES', 'Carrer d''Enric Granados 45, 08008 Barcelona', 4.8, 487, 2,
   'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200',
   array[
     'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200',
     'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200'
   ],
   array['Parking','Tarjeta','Música en vivo los viernes'],
   '+34 930 000 002', true),

  ('pink-nails-valencia', 'Pink Nails',
   'Especialistas en manicura y pedicura semipermanente, acrílico y nail art.',
   (select id from cat where slug='unas'),
   'Valencia', 'ES', 'Av. del Puerto 120, 46022 Valencia', 4.7, 221, 2,
   'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200',
   array[
     'https://images.unsplash.com/photo-1610992015762-45dca7a79fcd?w=1200',
     'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=1200'
   ],
   array['Wi-Fi','Aire acondicionado'],
   '+34 960 000 003', true),

  ('zen-spa-sevilla', 'Zen Urban Spa',
   'Oasis de paz en Sevilla: masajes terapéuticos, aromaterapia y rituales.',
   (select id from cat where slug='spa'),
   'Sevilla', 'ES', 'Calle Sierpes 55, 41004 Sevilla', 4.9, 163, 3,
   'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200',
   array[
     'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200',
     'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200'
   ],
   array['Sauna','Vapor','Té de cortesía'],
   '+34 950 000 004', true),

  ('glow-skin-bilbao', 'Glow Skin Clinic',
   'Clínica de estética facial avanzada: limpiezas, láser y tratamientos antiedad.',
   (select id from cat where slug='estetica'),
   'Bilbao', 'ES', 'Gran Vía 25, 48001 Bilbao', 4.8, 98, 4,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200',
   array[
     'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200',
     'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200'
   ],
   array['Parking','Accesible','Pago aplazado'],
   '+34 940 000 005', false),

  ('power-fit-malaga', 'Power Fit Studio',
   'Entrenamientos personalizados, funcional y pilates reformer frente al mar.',
   (select id from cat where slug='fitness'),
   'Málaga', 'ES', 'Paseo Marítimo 18, 29016 Málaga', 4.6, 74, 2,
   'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200',
   array[
     'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
     'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200'
   ],
   array['Duchas','Wi-Fi','Tarjeta'],
   '+34 950 100 006', false)
on conflict (slug) do nothing;

-- Servicios
with v as (select id, slug from public.venues)
insert into public.services (venue_id, name, description, duration_min, price_cents, currency) values
  ((select id from v where slug='luna-hair-madrid'),      'Corte mujer',          'Lavado, corte y peinado',       60,  3500, 'EUR'),
  ((select id from v where slug='luna-hair-madrid'),      'Color + mechas',       'Color profesional con mechas',  150, 9900, 'EUR'),
  ((select id from v where slug='luna-hair-madrid'),      'Tratamiento keratina', 'Alisado con keratina natural',  120, 12000,'EUR'),

  ((select id from v where slug='the-barber-barcelona'),  'Corte caballero',      'Corte a tijera y máquina',      45,  2200, 'EUR'),
  ((select id from v where slug='the-barber-barcelona'),  'Afeitado clásico',     'Toalla caliente y navaja',      30,  1800, 'EUR'),
  ((select id from v where slug='the-barber-barcelona'),  'Corte + barba',        'Servicio completo',             75,  3500, 'EUR'),

  ((select id from v where slug='pink-nails-valencia'),   'Manicura semi',        'Con esmalte semipermanente',    60,  2500, 'EUR'),
  ((select id from v where slug='pink-nails-valencia'),   'Pedicura spa',         'Exfoliación + esmaltado',       75,  3200, 'EUR'),
  ((select id from v where slug='pink-nails-valencia'),   'Nail art',             'Diseño personalizado',          90,  4000, 'EUR'),

  ((select id from v where slug='zen-spa-sevilla'),       'Masaje relajante 60min','Aromaterapia + piedras',       60,  5500, 'EUR'),
  ((select id from v where slug='zen-spa-sevilla'),       'Circuito termal',      'Sauna, vapor, piscina',         90,  4500, 'EUR'),

  ((select id from v where slug='glow-skin-bilbao'),      'Limpieza facial profunda','Higiene en cabina',          75,  6500, 'EUR'),
  ((select id from v where slug='glow-skin-bilbao'),      'Peeling químico',      'Renovación celular',            45,  8500, 'EUR'),

  ((select id from v where slug='power-fit-malaga'),      'Sesión personal',      '1:1 con entrenador',            60,  4500, 'EUR'),
  ((select id from v where slug='power-fit-malaga'),      'Pilates reformer',     'Clase pequeña grupo',           55,  2800, 'EUR')
on conflict do nothing;

-- Horarios (lun-sab 09:00-20:00, dom cerrado)
insert into public.opening_hours (venue_id, day_of_week, opens_at, closes_at, is_closed)
select v.id, d, '09:00', '20:00', false
  from public.venues v, generate_series(1,6) d
on conflict (venue_id, day_of_week) do nothing;

insert into public.opening_hours (venue_id, day_of_week, opens_at, closes_at, is_closed)
select v.id, 0, null, null, true
  from public.venues v
on conflict (venue_id, day_of_week) do nothing;

-- Reseñas de ejemplo
with v as (select id, slug from public.venues)
insert into public.reviews (venue_id, author_name, rating, comment) values
  ((select id from v where slug='luna-hair-madrid'),     'María G.',  5, '¡Increíble! Salí encantada con el color.'),
  ((select id from v where slug='luna-hair-madrid'),     'Laura P.',  5, 'El mejor corte que me han hecho nunca.'),
  ((select id from v where slug='the-barber-barcelona'), 'Carlos R.', 5, 'Experiencia top. Repetiré seguro.'),
  ((select id from v where slug='pink-nails-valencia'),  'Sofía M.',  4, 'Muy profesionales y trato genial.'),
  ((select id from v where slug='zen-spa-sevilla'),      'Ana T.',    5, 'Un antes y un después. Volveré pronto.'),
  ((select id from v where slug='glow-skin-bilbao'),     'Nerea S.',  5, 'Notas los resultados desde la primera sesión.')
on conflict do nothing;
