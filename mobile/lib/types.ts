// TypeScript interfaces for Momentum MVP

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  phone?: string;
  created_at: string;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  latitude: number;
  longitude: number;
  capacity?: number;
  cover_enabled: boolean;
  image_url?: string;
  created_at: string;
}

export interface LockIn {
  id: string;
  user_id: string;
  venue_id: string;
  checked_in_at: string;
  checked_out_at?: string;
  is_active: boolean;
  venue?: Venue;
  user?: User;
}

export interface CoverEvent {
  id: string;
  venue_id: string;
  name: string;
  description?: string;
  date: string;
  start_time: string;
  end_time?: string;
  image_url?: string;
  is_active: boolean;
  venue?: Venue;
  price_tiers?: PriceTier[];
  created_at: string;
}

export interface PriceTier {
  id: string;
  event_id: string;
  tier_name: string;
  price: number;
  available_quantity: number;
  sold_quantity: number;
  max_per_user?: number;
  created_at: string;
}

export interface CoverPurchase {
  id: string;
  user_id: string;
  event_id: string;
  tier_id: string;
  quantity: number;
  total_price: number;
  purchase_date: string;
  status: 'pending' | 'confirmed' | 'used' | 'refunded';
  qr_code?: string;
  event?: CoverEvent;
  tier?: PriceTier;
  venue?: Venue;
}

export interface ResaleListing {
  id: string;
  seller_id: string;
  purchase_id: string;
  asking_price: number;
  listed_at: string;
  status: 'active' | 'sold' | 'cancelled';
  purchase?: CoverPurchase;
}

// Momentum rating type
export type MomentumRating = 'low' | 'medium' | 'high';

// Enhanced Venue type with lock-in data for Social Map
export interface VenueWithLockIns extends Venue {
  active_lock_ins_count: number;
  momentum_rating: MomentumRating;
  friends_checked_in: User[];
}

// Pet Delivery App Types
export type ProductCategory = 'food' | 'treats' | 'toys' | 'accessories' | 'health' | 'grooming';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image_url: string;
  in_stock: boolean;
  brand: string;
  weight?: string;
  rating: number;
  review_count: number;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DeliveryAddress {
  id: string;
  user_id: string;
  street: string;
  city: string;
  state: string;
  zip_code: string;
  is_default: boolean;
}

export interface Order {
  id: string;
  user_id: string;
  items: CartItem[];
  delivery_address: DeliveryAddress;
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  created_at: string;
  estimated_delivery?: string;
}
