import { createClient } from '@supabase/supabase-js';

// Substitua com seus dados do Supabase para o banco funcionar no mundo todo!
// @ts-ignore
const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
// @ts-ignore
const supabaseAnonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
