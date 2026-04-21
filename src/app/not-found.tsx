import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-fresh grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <h1 className="text-6xl font-extrabold tracking-tight">404</h1>
        <p className="mt-3 text-lg text-ink/60">No encontramos lo que buscas.</p>
        <Link href="/" className="btn-primary mt-6">Volver al inicio</Link>
      </div>
    </section>
  );
}
