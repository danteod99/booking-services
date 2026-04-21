import { supabase, isSupabaseConfigured } from './supabase';
import type {
  Category,
  Venue,
  Service,
  OpeningHour,
  Review,
  VenueWithCategory,
} from './types';
import {
  mockCategories,
  mockVenues,
  mockServices,
  mockReviews,
  mockOpeningHours,
} from './mockData';

/**
 * Helpers de lectura. Si Supabase no está configurado, devolvemos datos mock
 * para que la UI siga siendo navegable en desarrollo.
 */

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured) return mockCategories;
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) {
    console.error('getCategories', error.message);
    return mockCategories;
  }
  return data ?? [];
}

export async function getFeaturedVenues(limit = 8): Promise<VenueWithCategory[]> {
  if (!isSupabaseConfigured) {
    return mockVenues.slice(0, limit).map((v) => ({
      ...v,
      categories: mapCategory(v.category_id),
    }));
  }
  const { data, error } = await supabase
    .from('venues')
    .select('*, categories(name, slug)')
    .eq('is_featured', true)
    .order('rating', { ascending: false })
    .limit(limit);
  if (error) {
    console.error('getFeaturedVenues', error.message);
    return [];
  }
  return (data as VenueWithCategory[]) ?? [];
}

export async function searchVenues(params: {
  q?: string;
  city?: string;
  category?: string;
}): Promise<VenueWithCategory[]> {
  if (!isSupabaseConfigured) {
    const q = (params.q ?? '').toLowerCase();
    const city = (params.city ?? '').toLowerCase();
    const cat = (params.category ?? '').toLowerCase();
    return mockVenues
      .filter((v) => {
        const matchQ = !q || v.name.toLowerCase().includes(q) || (v.description ?? '').toLowerCase().includes(q);
        const matchCity = !city || v.city.toLowerCase().includes(city);
        const matchCat = !cat || mapCategory(v.category_id)?.slug === cat;
        return matchQ && matchCity && matchCat;
      })
      .map((v) => ({ ...v, categories: mapCategory(v.category_id) }));
  }

  let q = supabase.from('venues').select('*, categories!inner(name, slug)');

  if (params.q) q = q.ilike('name', `%${params.q}%`);
  if (params.city) q = q.ilike('city', `%${params.city}%`);
  if (params.category) q = q.eq('categories.slug', params.category);

  const { data, error } = await q.order('rating', { ascending: false }).limit(48);
  if (error) {
    console.error('searchVenues', error.message);
    return [];
  }
  return (data as VenueWithCategory[]) ?? [];
}

export async function getVenueBySlug(slug: string): Promise<{
  venue: VenueWithCategory | null;
  services: Service[];
  reviews: Review[];
  hours: OpeningHour[];
}> {
  if (!isSupabaseConfigured) {
    const venue = mockVenues.find((v) => v.slug === slug) ?? null;
    return {
      venue: venue ? { ...venue, categories: mapCategory(venue.category_id) } : null,
      services: mockServices.filter((s) => s.venue_id === venue?.id),
      reviews: mockReviews.filter((r) => r.venue_id === venue?.id),
      hours: mockOpeningHours.filter((h) => h.venue_id === venue?.id),
    };
  }

  const { data: venue, error } = await supabase
    .from('venues')
    .select('*, categories(name, slug)')
    .eq('slug', slug)
    .maybeSingle();

  if (error || !venue) {
    console.error('getVenueBySlug', error?.message);
    return { venue: null, services: [], reviews: [], hours: [] };
  }

  const [servicesRes, reviewsRes, hoursRes] = await Promise.all([
    supabase.from('services').select('*').eq('venue_id', venue.id).order('price_cents'),
    supabase.from('reviews').select('*').eq('venue_id', venue.id).order('created_at', { ascending: false }).limit(20),
    supabase.from('opening_hours').select('*').eq('venue_id', venue.id).order('day_of_week'),
  ]);

  return {
    venue: venue as VenueWithCategory,
    services: servicesRes.data ?? [],
    reviews: reviewsRes.data ?? [],
    hours: hoursRes.data ?? [],
  };
}

export async function getServiceWithVenue(
  venueSlug: string,
  serviceId: string,
): Promise<{ venue: Venue | null; service: Service | null }> {
  if (!isSupabaseConfigured) {
    const venue = mockVenues.find((v) => v.slug === venueSlug) ?? null;
    const service = mockServices.find((s) => s.id === serviceId) ?? null;
    return { venue, service };
  }
  const { data: venue } = await supabase
    .from('venues')
    .select('*')
    .eq('slug', venueSlug)
    .maybeSingle();
  const { data: service } = await supabase
    .from('services')
    .select('*')
    .eq('id', serviceId)
    .maybeSingle();
  return { venue: (venue as Venue) ?? null, service: (service as Service) ?? null };
}

export async function createBooking(input: {
  venue_id: string;
  service_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  scheduled_at: string;
  notes?: string;
}) {
  if (!isSupabaseConfigured) {
    // Fallback: simular éxito en modo demo
    await new Promise((r) => setTimeout(r, 400));
    return { ok: true as const, id: 'mock-' + Date.now() };
  }
  const { data, error } = await supabase
    .from('bookings')
    .insert(input)
    .select('id')
    .single();
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const, id: data.id as string };
}

// Helpers
function mapCategory(id: string | null) {
  const c = mockCategories.find((c) => c.id === id);
  return c ? { name: c.name, slug: c.slug } : null;
}
