import type {
  Category,
  Venue,
  Service,
  Review,
  OpeningHour,
} from './types';

/**
 * Datos de respaldo para que la UI sea navegable sin Supabase configurado.
 * Espejo del seed SQL en /supabase/schema.sql.
 */

const now = new Date().toISOString();

export const mockCategories: Category[] = [
  { id: 'c-pel', slug: 'peluqueria', name: 'Peluquería',      icon: 'Scissors', image_url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800', sort_order: 1, created_at: now },
  { id: 'c-bar', slug: 'barberia',   name: 'Barbería',        icon: 'User',     image_url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800', sort_order: 2, created_at: now },
  { id: 'c-nai', slug: 'unas',       name: 'Uñas',            icon: 'Sparkles', image_url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800', sort_order: 3, created_at: now },
  { id: 'c-spa', slug: 'spa',        name: 'Spa y masajes',   icon: 'Flower',   image_url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800', sort_order: 4, created_at: now },
  { id: 'c-dep', slug: 'depilacion', name: 'Depilación',      icon: 'Zap',      image_url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800', sort_order: 5, created_at: now },
  { id: 'c-maq', slug: 'maquillaje', name: 'Maquillaje',      icon: 'Palette',  image_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', sort_order: 6, created_at: now },
  { id: 'c-fit', slug: 'fitness',    name: 'Fitness',         icon: 'Dumbbell', image_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', sort_order: 7, created_at: now },
  { id: 'c-est', slug: 'estetica',   name: 'Estética facial', icon: 'Heart',    image_url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800', sort_order: 8, created_at: now },
];

export const mockVenues: Venue[] = [
  {
    id: 'v-luna',
    slug: 'luna-hair-madrid',
    name: 'Luna Hair Studio',
    description: 'Peluquería boutique en el corazón de Madrid con un equipo de estilistas expertos.',
    category_id: 'c-pel',
    city: 'Madrid', country: 'ES', address: 'Calle Fuencarral 82, 28004 Madrid',
    latitude: null, longitude: null, rating: 4.9, review_count: 312, price_level: 3,
    cover_url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200',
    ],
    amenities: ['Wi-Fi', 'Café gratis', 'Accesible', 'Tarjeta'],
    phone: '+34 910 000 001', is_featured: true, created_at: now,
  },
  {
    id: 'v-barber',
    slug: 'the-barber-barcelona',
    name: 'The Barber BCN',
    description: 'Barbería clásica con toque moderno. Corte, barba y ritual caliente.',
    category_id: 'c-bar',
    city: 'Barcelona', country: 'ES', address: "Carrer d'Enric Granados 45, 08008 Barcelona",
    latitude: null, longitude: null, rating: 4.8, review_count: 487, price_level: 2,
    cover_url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200',
    ],
    amenities: ['Parking', 'Tarjeta', 'Música en vivo los viernes'],
    phone: '+34 930 000 002', is_featured: true, created_at: now,
  },
  {
    id: 'v-nails',
    slug: 'pink-nails-valencia',
    name: 'Pink Nails',
    description: 'Especialistas en manicura y pedicura semipermanente, acrílico y nail art.',
    category_id: 'c-nai',
    city: 'Valencia', country: 'ES', address: 'Av. del Puerto 120, 46022 Valencia',
    latitude: null, longitude: null, rating: 4.7, review_count: 221, price_level: 2,
    cover_url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1610992015762-45dca7a79fcd?w=1200',
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=1200',
    ],
    amenities: ['Wi-Fi', 'Aire acondicionado'],
    phone: '+34 960 000 003', is_featured: true, created_at: now,
  },
  {
    id: 'v-zen',
    slug: 'zen-spa-sevilla',
    name: 'Zen Urban Spa',
    description: 'Oasis de paz en Sevilla: masajes terapéuticos, aromaterapia y rituales.',
    category_id: 'c-spa',
    city: 'Sevilla', country: 'ES', address: 'Calle Sierpes 55, 41004 Sevilla',
    latitude: null, longitude: null, rating: 4.9, review_count: 163, price_level: 3,
    cover_url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200',
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200',
    ],
    amenities: ['Sauna', 'Vapor', 'Té de cortesía'],
    phone: '+34 950 000 004', is_featured: true, created_at: now,
  },
  {
    id: 'v-glow',
    slug: 'glow-skin-bilbao',
    name: 'Glow Skin Clinic',
    description: 'Clínica de estética facial avanzada: limpiezas, láser y tratamientos antiedad.',
    category_id: 'c-est',
    city: 'Bilbao', country: 'ES', address: 'Gran Vía 25, 48001 Bilbao',
    latitude: null, longitude: null, rating: 4.8, review_count: 98, price_level: 4,
    cover_url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200',
    ],
    amenities: ['Parking', 'Accesible', 'Pago aplazado'],
    phone: '+34 940 000 005', is_featured: false, created_at: now,
  },
  {
    id: 'v-fit',
    slug: 'power-fit-malaga',
    name: 'Power Fit Studio',
    description: 'Entrenamientos personalizados, funcional y pilates reformer frente al mar.',
    category_id: 'c-fit',
    city: 'Málaga', country: 'ES', address: 'Paseo Marítimo 18, 29016 Málaga',
    latitude: null, longitude: null, rating: 4.6, review_count: 74, price_level: 2,
    cover_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200',
    ],
    amenities: ['Duchas', 'Wi-Fi', 'Tarjeta'],
    phone: '+34 950 100 006', is_featured: false, created_at: now,
  },
];

export const mockServices: Service[] = [
  { id: 's-1',  venue_id: 'v-luna',   name: 'Corte mujer',          description: 'Lavado, corte y peinado',        duration_min: 60,  price_cents: 3500,  currency: 'EUR', created_at: now },
  { id: 's-2',  venue_id: 'v-luna',   name: 'Color + mechas',       description: 'Color profesional con mechas',   duration_min: 150, price_cents: 9900,  currency: 'EUR', created_at: now },
  { id: 's-3',  venue_id: 'v-luna',   name: 'Tratamiento keratina', description: 'Alisado con keratina natural',   duration_min: 120, price_cents: 12000, currency: 'EUR', created_at: now },
  { id: 's-4',  venue_id: 'v-barber', name: 'Corte caballero',      description: 'Corte a tijera y máquina',       duration_min: 45,  price_cents: 2200,  currency: 'EUR', created_at: now },
  { id: 's-5',  venue_id: 'v-barber', name: 'Afeitado clásico',     description: 'Toalla caliente y navaja',       duration_min: 30,  price_cents: 1800,  currency: 'EUR', created_at: now },
  { id: 's-6',  venue_id: 'v-barber', name: 'Corte + barba',        description: 'Servicio completo',              duration_min: 75,  price_cents: 3500,  currency: 'EUR', created_at: now },
  { id: 's-7',  venue_id: 'v-nails',  name: 'Manicura semi',        description: 'Con esmalte semipermanente',     duration_min: 60,  price_cents: 2500,  currency: 'EUR', created_at: now },
  { id: 's-8',  venue_id: 'v-nails',  name: 'Pedicura spa',         description: 'Exfoliación + esmaltado',        duration_min: 75,  price_cents: 3200,  currency: 'EUR', created_at: now },
  { id: 's-9',  venue_id: 'v-nails',  name: 'Nail art',             description: 'Diseño personalizado',           duration_min: 90,  price_cents: 4000,  currency: 'EUR', created_at: now },
  { id: 's-10', venue_id: 'v-zen',    name: 'Masaje relajante 60min', description: 'Aromaterapia + piedras',       duration_min: 60,  price_cents: 5500,  currency: 'EUR', created_at: now },
  { id: 's-11', venue_id: 'v-zen',    name: 'Circuito termal',      description: 'Sauna, vapor, piscina',          duration_min: 90,  price_cents: 4500,  currency: 'EUR', created_at: now },
  { id: 's-12', venue_id: 'v-glow',   name: 'Limpieza facial profunda', description: 'Higiene en cabina',          duration_min: 75,  price_cents: 6500,  currency: 'EUR', created_at: now },
  { id: 's-13', venue_id: 'v-glow',   name: 'Peeling químico',      description: 'Renovación celular',             duration_min: 45,  price_cents: 8500,  currency: 'EUR', created_at: now },
  { id: 's-14', venue_id: 'v-fit',    name: 'Sesión personal',      description: '1:1 con entrenador',             duration_min: 60,  price_cents: 4500,  currency: 'EUR', created_at: now },
  { id: 's-15', venue_id: 'v-fit',    name: 'Pilates reformer',     description: 'Clase pequeña grupo',            duration_min: 55,  price_cents: 2800,  currency: 'EUR', created_at: now },
];

export const mockReviews: Review[] = [
  { id: 'r-1', venue_id: 'v-luna',   author_name: 'María G.',  rating: 5, comment: '¡Increíble! Salí encantada con el color.', created_at: now },
  { id: 'r-2', venue_id: 'v-luna',   author_name: 'Laura P.',  rating: 5, comment: 'El mejor corte que me han hecho nunca.',    created_at: now },
  { id: 'r-3', venue_id: 'v-barber', author_name: 'Carlos R.', rating: 5, comment: 'Experiencia top. Repetiré seguro.',         created_at: now },
  { id: 'r-4', venue_id: 'v-nails',  author_name: 'Sofía M.',  rating: 4, comment: 'Muy profesionales y trato genial.',         created_at: now },
  { id: 'r-5', venue_id: 'v-zen',    author_name: 'Ana T.',    rating: 5, comment: 'Un antes y un después. Volveré pronto.',    created_at: now },
  { id: 'r-6', venue_id: 'v-glow',   author_name: 'Nerea S.',  rating: 5, comment: 'Notas los resultados desde la primera sesión.', created_at: now },
];

export const mockOpeningHours: OpeningHour[] = mockVenues.flatMap((v) => [
  { id: `${v.id}-0`, venue_id: v.id, day_of_week: 0, opens_at: null,   closes_at: null,   is_closed: true  },
  { id: `${v.id}-1`, venue_id: v.id, day_of_week: 1, opens_at: '09:00', closes_at: '20:00', is_closed: false },
  { id: `${v.id}-2`, venue_id: v.id, day_of_week: 2, opens_at: '09:00', closes_at: '20:00', is_closed: false },
  { id: `${v.id}-3`, venue_id: v.id, day_of_week: 3, opens_at: '09:00', closes_at: '20:00', is_closed: false },
  { id: `${v.id}-4`, venue_id: v.id, day_of_week: 4, opens_at: '09:00', closes_at: '20:00', is_closed: false },
  { id: `${v.id}-5`, venue_id: v.id, day_of_week: 5, opens_at: '09:00', closes_at: '20:00', is_closed: false },
  { id: `${v.id}-6`, venue_id: v.id, day_of_week: 6, opens_at: '09:00', closes_at: '20:00', is_closed: false },
]);
