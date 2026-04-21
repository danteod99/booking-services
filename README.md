# BookingServices — Copia de Fresha.com/es con Next.js + Supabase

Réplica funcional de [fresha.com/es](https://www.fresha.com/es) — una plataforma de reservas para salones de peluquería, barbería, uñas, spa y estética. Construida con **Next.js 14 (App Router)**, **Tailwind CSS** y **Supabase (Postgres)**.

## Características

- Landing page inspirada en Fresha (hero + buscador, categorías, venues destacados, ciudades, CTA).
- Búsqueda con filtros por ciudad y categoría (`/search?q=&city=&category=`).
- Ficha de salón con galería, servicios, horarios, comodidades y reseñas (`/venue/[slug]`).
- Flujo de reserva funcional que escribe en la tabla `bookings` de Supabase (`/booking/[slug]/[serviceId]`).
- Fallback con **datos mock** si Supabase no está configurado — la UI es navegable desde el minuto cero.
- Totalmente en español, 100% responsive.

## Stack

| Capa          | Tecnología                       |
|---------------|----------------------------------|
| Framework     | Next.js 14 (App Router, RSC)     |
| Lenguaje      | TypeScript 5                     |
| Estilos       | Tailwind CSS 3                   |
| Iconos        | `lucide-react`                   |
| Base de datos | Supabase (Postgres) con RLS      |

## 1. Instalación

```bash
cd /Users/renzo/BookingServices
npm install
```

## 2. Configurar Supabase

1. Entra en [supabase.com](https://supabase.com) y crea un proyecto nuevo (gratis).
2. En el menú lateral abre **SQL Editor → New query** y pega el contenido de [`supabase/schema.sql`](./supabase/schema.sql). Pulsa **Run**. Esto crea las tablas, las políticas RLS y carga datos de ejemplo.
3. Abre **Project Settings → API** y copia:
   - `Project URL`
   - `anon public key`
4. Crea el fichero `.env.local` a partir del ejemplo:

   ```bash
   cp .env.local.example .env.local
   ```

   Y rellena:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=ey...
   ```

> Si omites este paso, la app **sigue funcionando con datos mock** (no persiste reservas).

## 3. Levantar la app

```bash
npm run dev
```

Abre <http://localhost:3000>.

## Estructura

```
src/
├── app/
│   ├── layout.tsx              # layout global con Navbar y Footer
│   ├── page.tsx                # home (réplica de fresha.com/es)
│   ├── globals.css             # estilos Tailwind + utilidades
│   ├── search/page.tsx         # resultados de búsqueda
│   ├── venue/[slug]/page.tsx   # ficha de salón
│   ├── booking/[slug]/[serviceId]/page.tsx  # flujo de reserva
│   ├── login/page.tsx          # demo login
│   ├── for-business/page.tsx   # landing para negocios
│   └── not-found.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── SearchBar.tsx
│   ├── CategoryGrid.tsx
│   ├── VenueCard.tsx
│   └── BookingForm.tsx
└── lib/
    ├── supabase.ts             # cliente Supabase
    ├── queries.ts              # helpers de lectura + fallback mock
    ├── mockData.ts             # datos demo (espejo del seed SQL)
    ├── types.ts                # tipos de la BBDD
    └── utils.ts                # formateadores (€, duración…)
supabase/
└── schema.sql                  # esquema + RLS + seed
```

## Esquema de datos

- `categories` — peluquería, barbería, uñas, spa, etc.
- `venues` — salones (nombre, ciudad, rating, galería, comodidades…).
- `services` — servicios que ofrece cada venue (duración y precio en céntimos).
- `opening_hours` — horarios por día de la semana.
- `reviews` — reseñas por venue.
- `bookings` — reservas (nombre, email, teléfono, fecha, estado).

Todas las tablas tienen RLS activado: lectura pública para catálogo, inserción libre para `bookings` (como invitado).

## Próximos pasos sugeridos

- Añadir Supabase Auth (email, Google) y vincular `bookings.customer_id`.
- Integrar Mapbox o Google Maps en la página de búsqueda.
- Subir imágenes a Supabase Storage desde un panel de administración.
- Configurar Edge Functions para notificaciones por email.
- Añadir Stripe / Redsys para cobros en el flujo de reserva.

## Licencia

Este proyecto es una **demo educativa** inspirada visualmente en Fresha. No afiliada a Fresha Group Ltd.
