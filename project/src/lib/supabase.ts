import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Achievement {
  id: string;
  student_name: string;
  roll_number: string;
  academic_year: string;
  event_category: string;
  event_name: string;
  achievement_level: string;
  certificate_url: string | null;
  created_at: string;
  updated_at: string;
}
