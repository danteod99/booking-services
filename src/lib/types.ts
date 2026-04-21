export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  image_url: string | null;
  sort_order: number;
  created_at: string;
};

export type Venue = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  category_id: string | null;
  city: string;
  country: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  rating: number;
  review_count: number;
  price_level: number;
  cover_url: string | null;
  gallery: string[];
  amenities: string[];
  phone: string | null;
  is_featured: boolean;
  created_at: string;
};

export type Service = {
  id: string;
  venue_id: string;
  name: string;
  description: string | null;
  duration_min: number;
  price_cents: number;
  currency: string;
  created_at: string;
};

export type OpeningHour = {
  id: string;
  venue_id: string;
  day_of_week: number; // 0 = domingo
  opens_at: string | null;
  closes_at: string | null;
  is_closed: boolean;
};

export type Review = {
  id: string;
  venue_id: string;
  author_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export type Booking = {
  id: string;
  venue_id: string;
  service_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  scheduled_at: string;
  notes: string | null;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
};

export type VenueWithCategory = Venue & {
  categories: Pick<Category, 'name' | 'slug'> | null;
};
