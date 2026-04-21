import Link from 'next/link';

export default function LoginPage() {
  return (
    <section className="container-fresh grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-md rounded-2xl border border-ink/10 bg-white p-8 shadow-card">
        <h1 className="text-2xl font-bold">Iniciar sesión</h1>
        <p className="mt-2 text-sm text-ink/60">
          Esta es una pantalla de demostración. La autenticación con Supabase está
          preparada en el esquema pero desactivada en este proyecto.
        </p>
        <form className="mt-6 space-y-3">
          <label className="block">
            <span className="text-xs font-medium text-ink/60">Email</span>
            <input type="email" className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink" placeholder="tu@email.com" />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-ink/60">Contraseña</span>
            <input type="password" className="mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink" placeholder="••••••••" />
          </label>
          <button type="button" className="btn-primary w-full" disabled>
            Entrar (demo)
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-ink/50">
          ¿Aún no tienes cuenta? <Link href="#" className="font-semibold text-brand-700">Regístrate</Link>
        </p>
      </div>
    </section>
  );
}
