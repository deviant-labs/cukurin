import { createClient } from '@supabase/supabase-js';

// Ambil kunci rahasia dari file .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Buat koneksi (Bridge)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);