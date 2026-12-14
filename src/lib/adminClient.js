import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabaseUrl, supabaseAnonKey } from './supabase';

export { isSupabaseConfigured };
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
export const ADMIN_SECRET_KEY = import.meta.env.VITE_ADMIN_ACCESS_KEY || 'irfan-admin-2025';
