import Link from 'next/link';
import { Calendar, CreditCard, Megaphone, Users, ShieldCheck, Sparkles } from 'lucide-react';

export default function ForBusinessPage() {
  return (
    <>
      <section className="container-fresh grid items-center gap-10 pt-14 pb-16 md:grid-cols-2">
        <div>
          <span className="chip">Software para salones</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Hazlo crecer. <br /> Gratis para siempre.
          </h1>
          <p className="mt-4 max-w-md text-lg text-ink/70">
            Calendario, pagos, clientes y marketing en un solo lugar. La plataforma
            todo-en-uno que potencia más de 450.000 profesionales.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="#" className="btn-primary">Crear cuenta gratis</Link>
            <Link href="#" className="btn-secondary">Ver precios</Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-ink/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=1400" alt="Dashboard" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="container-fresh">
        <h2 className="text-2xl font-bold md:text-3xl">Todo lo que necesitas para operar</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">{f.icon}</div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-ink/60">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const FEATURES = [
  { icon: <Calendar   className="h-6 w-6" />, title: 'Calendario inteligente', text: 'Gestiona tu agenda con arrastrar-soltar, multi-recurso y recordatorios.' },
  { icon: <CreditCard className="h-6 w-6" />, title: 'Pagos y TPV',             text: 'Cobra online u offline con tarifas bajas y depósitos.' },
  { icon: <Megaphone  className="h-6 w-6" />, title: 'Marketing',               text: 'Campañas de email y SMS para fidelizar clientes.' },
  { icon: <Users      className="h-6 w-6" />, title: 'Ficha de cliente',        text: 'Historial, notas y preferencias a un clic.' },
  { icon: <ShieldCheck className="h-6 w-6" />,title: 'Sin comisiones',          text: 'Reservas ilimitadas gratis para nuevos clientes que vengan de tu web.' },
  { icon: <Sparkles   className="h-6 w-6" />, title: 'Posicionamiento',         text: 'Aparece en el marketplace y gana visibilidad.' },
];
