import { createClient } from '@supabase/supabase-js';

// Usando variables de entorno para mayor seguridad en producción
export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
export const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
    console.warn("Faltan las variables de entorno de Supabase. Verifica tu archivo .env");
}

export const supabase = createClient(supabaseUrl, supabaseKey);

