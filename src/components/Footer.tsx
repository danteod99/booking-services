import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-ink text-white">
      <div className="container-fresh grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7L12 17.8 5.7 20.9l1.7-7L2 9.2l7.1-.6L12 2z" />
              </svg>
            </span>
            <span className="text-lg font-bold">booking<span className="text-brand-300">services</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-white/70">
            La plataforma nº1 para reservar y gestionar tus servicios de belleza y bienestar.
            Inspirado en Fresha, construido con Next.js y Supabase.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Instagram className="h-4 w-4"/></a>
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Facebook  className="h-4 w-4"/></a>
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Twitter   className="h-4 w-4"/></a>
            <a href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Youtube   className="h-4 w-4"/></a>
          </div>
        </div>

        <FooterCol title="Empresa" links={[
          ['Sobre nosotros', '#'],
          ['Carreras', '#'],
          ['Prensa', '#'],
          ['Blog', '#'],
        ]}/>
        <FooterCol title="Para clientes" links={[
          ['Explorar', '/search'],
          ['Regalos', '#'],
          ['App móvil', '#'],
          ['Soporte', '#'],
        ]}/>
        <FooterCol title="Para negocios" links={[
          ['Por qué booking', '#'],
          ['Precios', '#'],
          ['Calendario', '#'],
          ['Marketing', '#'],
        ]}/>
      </div>

      <div className="border-t border-white/10">
        <div className="container-fresh flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} BookingServices. Demo educativa inspirada en Fresha.</p>
          <div className="flex gap-5">
            <Link href="#">Privacidad</Link>
            <Link href="#">Términos</Link>
            <Link href="#">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-4 space-y-3 text-sm text-white/70">
        {links.map(([label, href]) => (
          <li key={label}><Link href={href} className="hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
