import { createClient } from '@/lib/supabase/server';
import type { Category, MenuItem, RestaurantSettings } from '@/lib/types';

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('is_visible', true)
    .order('sort_order');
  return data ?? [];
}

export async function getMenuItems(): Promise<MenuItem[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_published', true)
    .order('sort_order');
  return data ?? [];
}

export async function getFeaturedItems(): Promise<MenuItem[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('sort_order');
  return data ?? [];
}

export async function getRestaurantSettings(): Promise<RestaurantSettings | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('restaurant_settings')
    .select('*')
    .eq('id', '00000000-0000-0000-0000-000000000001')
    .maybeSingle();
  return data;
}
