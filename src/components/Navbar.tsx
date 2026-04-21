import Link from 'next/link';
import { Menu, Globe } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-ink/5 bg-white/90 backdrop-blur">
      <div className="container-fresh flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-ink text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7L12 17.8 5.7 20.9l1.7-7L2 9.2l7.1-.6L12 2z" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight">booking<span className="text-brand-600">services</span></span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/search?category=peluqueria" className="text-sm font-medium text-ink/80 hover:text-ink">Peluquería</Link>
          <Link href="/search?category=barberia"   className="text-sm font-medium text-ink/80 hover:text-ink">Barbería</Link>
          <Link href="/search?category=unas"       className="text-sm font-medium text-ink/80 hover:text-ink">Uñas</Link>
          <Link href="/search?category=spa"        className="text-sm font-medium text-ink/80 hover:text-ink">Spa</Link>
          <Link href="/search"                     className="text-sm font-medium text-ink/80 hover:text-ink">Ver todo</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden items-center gap-1 rounded-full border border-ink/10 px-3 py-2 text-sm text-ink/80 hover:bg-ink/5 md:inline-flex">
            <Globe className="h-4 w-4" /> ES
          </button>
          <Link href="/for-business" className="hidden rounded-full px-3 py-2 text-sm font-semibold text-ink/80 hover:text-ink md:inline">
            Para negocios
          </Link>
          <Link href="/login" className="btn-primary !py-2 !px-4 !text-sm">Iniciar sesión</Link>
          <button aria-label="Menú" className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
