import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // No cortamos el build — solo avisamos. En runtime las queries devolverán error controlado.
  // eslint-disable-next-line no-console
  console.warn(
    '[supabase] Falta NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY. ' +
      'Copia .env.local.example a .env.local y rellena las credenciales.',
  );
}

export const supabase: SupabaseClient = createClient(
  supabaseUrl ?? 'http://localhost',
  supabaseAnonKey ?? 'anon',
  {
    auth: { persistSession: false },
  },
);

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
