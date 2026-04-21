import Link from 'next/link';
import type { Category } from '@/lib/types';
import {
  Scissors, User, Sparkles, Flower, Zap, Palette, Dumbbell, Heart,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Scissors, User, Sparkles, Flower, Zap, Palette, Dumbbell, Heart,
};

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
      {categories.map((c) => {
        const Icon = ICONS[c.icon ?? ''] ?? Sparkles;
        return (
          <Link
            key={c.id}
            href={`/search?category=${c.slug}`}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-ink/5 bg-white p-4 text-center transition hover:border-ink/20 hover:shadow-card"
          >
            <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-brand-100">
              <Icon className="h-6 w-6" />
            </div>
            <span className="text-sm font-medium text-ink">{c.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
