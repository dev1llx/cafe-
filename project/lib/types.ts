export type Category = {
  id: string;
  name: string;
  sort_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
};

export type MenuItem = {
  id: string;
  category_id: string;
  english_name: string;
  swahili_name: string | null;
  english_description: string | null;
  swahili_description: string | null;
  price: number;
  image_url: string | null;
  is_published: boolean;
  is_available: boolean;
  is_popular: boolean;
  is_new: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type MenuItemWithCategory = MenuItem & {
  category: Category | null;
};

export type RestaurantSettings = {
  id: string;
  restaurant_name: string;
  tagline: string;
  description: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  google_maps_url: string | null;
  opening_hours: Record<string, string> | null;
  instagram_url: string | null;
  facebook_url: string | null;
  story: string | null;
  enable_call_button: boolean;
  enable_whatsapp_button: boolean;
  enable_directions_button: boolean;
  updated_at: string;
};

export type Language = 'en' | 'sw';

export type AdminStats = {
  totalItems: number;
  publishedItems: number;
  unpublishedItems: number;
  hiddenItems: number;
  popularItems: number;
  featuredItems: number;
  totalCategories: number;
};
