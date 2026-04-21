'use client';

import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { Search, MapPin, Calendar, Clock } from 'lucide-react';

type Props = {
  defaultQ?: string;
  defaultCity?: string;
  size?: 'lg' | 'md';
};

export default function SearchBar({ defaultQ = '', defaultCity = '', size = 'lg' }: Props) {
  const router = useRouter();
  const [q, setQ] = useState(defaultQ);
  const [city, setCity] = useState(defaultCity);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (city) params.set('city', city);
    router.push(`/search?${params.toString()}`);
  }

  const pad = size === 'lg' ? 'py-4' : 'py-3';

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card md:flex-row md:divide-x md:divide-y-0"
    >
      <Field icon={<Search className="h-5 w-5 text-ink/60" />} label="Todos los tratamientos y salones">
        <input
          className={`w-full bg-transparent ${pad} text-sm outline-none placeholder:text-ink/40`}
          placeholder="Ej. corte, masaje, manicura…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </Field>
      <Field icon={<MapPin className="h-5 w-5 text-ink/60" />} label="Ubicación actual">
        <input
          className={`w-full bg-transparent ${pad} text-sm outline-none placeholder:text-ink/40`}
          placeholder="Madrid, Barcelona, Valencia…"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </Field>
      <Field icon={<Calendar className="h-5 w-5 text-ink/60" />} label="Cualquier fecha" className="hidden md:flex">
        <input className={`w-full bg-transparent ${pad} text-sm outline-none placeholder:text-ink/40`} placeholder="Hoy" />
      </Field>
      <Field icon={<Clock className="h-5 w-5 text-ink/60" />} label="Cualquier hora" className="hidden lg:flex">
        <input className={`w-full bg-transparent ${pad} text-sm outline-none placeholder:text-ink/40`} placeholder="A cualquier hora" />
      </Field>
      <div className="flex items-center justify-center p-2">
        <button type="submit" className="btn-primary h-12 w-full md:w-auto">
          <Search className="h-4 w-4" /> Buscar
        </button>
      </div>
    </form>
  );
}

function Field({
  icon,
  label,
  children,
  className = '',
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-1 items-center gap-3 px-4 py-1 ${className}`}>
      <div className="shrink-0">{icon}</div>
      <div className="flex-1">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-ink/50">{label}</div>
        {children}
      </div>
    </div>
  );
}
