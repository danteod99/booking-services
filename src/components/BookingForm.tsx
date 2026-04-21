'use client';

import { useMemo, useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { createBooking } from '@/lib/queries';

type Props = {
  venueId: string;
  venueSlug: string;
  serviceId: string;
};

export default function BookingForm({ venueId, venueSlug, serviceId }: Props) {
  const router = useRouter();

  const today = new Date();
  const [date, setDate] = useState(today.toISOString().slice(0, 10));
  const [time, setTime] = useState('10:00');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  // Slots simples cada 30 min
  const slots = useMemo(
    () => {
      const out: string[] = [];
      for (let h = 9; h < 20; h++) {
        out.push(`${String(h).padStart(2, '0')}:00`);
        out.push(`${String(h).padStart(2, '0')}:30`);
      }
      return out;
    },
    [],
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const scheduled_at = new Date(`${date}T${time}:00`).toISOString();

    const res = await createBooking({
      venue_id: venueId,
      service_id: serviceId,
      customer_name: name,
      customer_email: email,
      customer_phone: phone || undefined,
      scheduled_at,
      notes: notes || undefined,
    });
    setLoading(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfirmedId(res.id);
  }

  if (confirmedId) {
    return (
      <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-green-600 text-white">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-bold">¡Reserva confirmada!</h2>
        <p className="mt-2 text-ink/70">
          Te hemos enviado la confirmación a <strong>{email}</strong>. Referencia: <code className="rounded bg-white px-2 py-0.5 text-xs">{confirmedId.slice(0, 8)}</code>
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => router.push(`/venue/${venueSlug}`)}
            className="btn-secondary"
          >
            Volver al salón
          </button>
          <button
            onClick={() => router.push('/')}
            className="btn-primary"
          >
            Ir al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-8">
      {/* Fecha / hora */}
      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-wide text-ink/60">1. Fecha y hora</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-ink/60">Fecha</span>
            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-ink/60">Hora</span>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            >
              {slots.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
        </div>
      </fieldset>

      {/* Datos */}
      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-wide text-ink/60">2. Tus datos</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Input label="Nombre completo" value={name} onChange={setName} required />
          <Input label="Email" type="email" value={email} onChange={setEmail} required />
          <Input label="Teléfono (opcional)" value={phone} onChange={setPhone} />
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-ink/60">Notas para el salón (opcional)</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
              placeholder="Alergias, preferencias, etc."
            />
          </label>
        </div>
      </fieldset>

      {error ? (
        <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</div>
      ) : null}

      <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {loading ? 'Reservando…' : 'Confirmar reserva'}
      </button>

      <p className="text-xs text-ink/50">
        Al confirmar aceptas los términos del servicio. Puedes cancelar gratis hasta 24h antes.
      </p>
    </form>
  );
}

function Input({
  label,
  value,
  onChange,
  type = 'text',
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-ink/60">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
      />
    </label>
  );
}
