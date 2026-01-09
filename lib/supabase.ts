import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Validate environment variables in production build
if (typeof window === 'undefined' && (!supabaseUrl || !supabaseAnonKey)) {
  console.warn(
    'Missing Supabase environment variables. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface RegistrationData {
  id?: string;
  full_name: string;
  phone: string;
  whatsapp: string;
  major: string;
  created_at?: string;
}
