import {
  User,
  Venue,
  VenueWithLockIns,
  CoverEvent,
  PriceTier,
  CoverPurchase,
} from './types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    avatar_url: 'https://i.pravatar.cc/150?img=12',
    phone: '+1234567890',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    avatar_url: 'https://i.pravatar.cc/150?img=5',
    created_at: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    email: 'mike.johnson@example.com',
    name: 'Mike Johnson',
    avatar_url: 'https://i.pravatar.cc/150?img=33',
    created_at: '2024-01-03T00:00:00Z',
  },
  {
    id: '4',
    email: 'sarah.williams@example.com',
    name: 'Sarah Williams',
    avatar_url: 'https://i.pravatar.cc/150?img=20',
    created_at: '2024-01-04T00:00:00Z',
  },
];

// Current user (the logged-in user)
export const currentUser = mockUsers[0];

// Mock Venues
export const mockVenues: Venue[] = [
  {
    id: '1',
    name: 'The Blue Room',
    address: '123 Main St',
    city: 'Austin',
    state: 'TX',
    zip_code: '78701',
    latitude: 30.2672,
    longitude: -97.7431,
    capacity: 500,
    cover_enabled: true,
    image_url: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=400',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Sunset Lounge',
    address: '456 6th Street',
    city: 'Austin',
    state: 'TX',
    zip_code: '78702',
    latitude: 30.2676,
    longitude: -97.7434,
    capacity: 300,
    cover_enabled: true,
    image_url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=400',
    created_at: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    name: 'Electric Dreams',
    address: '789 Congress Ave',
    city: 'Austin',
    state: 'TX',
    zip_code: '78701',
    latitude: 30.2680,
    longitude: -97.7426,
    capacity: 800,
    cover_enabled: true,
    image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    created_at: '2024-01-03T00:00:00Z',
  },
  {
    id: '4',
    name: 'Neon Nights',
    address: '321 Rainey St',
    city: 'Austin',
    state: 'TX',
    zip_code: '78701',
    latitude: 30.2610,
    longitude: -97.7390,
    capacity: 400,
    cover_enabled: true,
    image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400',
    created_at: '2024-01-04T00:00:00Z',
  },
];

// Mock Venues with Lock-Ins for Social Map
export const mockVenuesWithLockIns: VenueWithLockIns[] = [
  {
    ...mockVenues[0],
    active_lock_ins_count: 42,
    momentum_rating: 'high',
    friends_checked_in: [mockUsers[1], mockUsers[2]],
  },
  {
    ...mockVenues[1],
    active_lock_ins_count: 18,
    momentum_rating: 'medium',
    friends_checked_in: [mockUsers[3]],
  },
  {
    ...mockVenues[2],
    active_lock_ins_count: 67,
    momentum_rating: 'high',
    friends_checked_in: [mockUsers[1], mockUsers[2], mockUsers[3]],
  },
  {
    ...mockVenues[3],
    active_lock_ins_count: 5,
    momentum_rating: 'low',
    friends_checked_in: [],
  },
];

// Mock Price Tiers
const mockPriceTiers: PriceTier[] = [
  {
    id: '1',
    event_id: '1',
    tier_name: 'Early Bird',
    price: 15.0,
    available_quantity: 100,
    sold_quantity: 85,
    max_per_user: 4,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    event_id: '1',
    tier_name: 'General Admission',
    price: 25.0,
    available_quantity: 200,
    sold_quantity: 120,
    max_per_user: 4,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    event_id: '2',
    tier_name: 'Standard',
    price: 20.0,
    available_quantity: 150,
    sold_quantity: 90,
    max_per_user: 4,
    created_at: '2024-01-02T00:00:00Z',
  },
  {
    id: '4',
    event_id: '3',
    tier_name: 'VIP',
    price: 50.0,
    available_quantity: 50,
    sold_quantity: 30,
    max_per_user: 2,
    created_at: '2024-01-03T00:00:00Z',
  },
];

// Mock Cover Events
export const mockCoverEvents: CoverEvent[] = [
  {
    id: '1',
    venue_id: '1',
    name: 'Friday Night Live',
    description: 'Live DJ and dancing all night long',
    date: '2024-11-15',
    start_time: '21:00',
    end_time: '02:00',
    image_url: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400',
    is_active: true,
    venue: mockVenues[0],
    price_tiers: [mockPriceTiers[0], mockPriceTiers[1]],
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    venue_id: '2',
    name: 'Saturday Sunset Sessions',
    description: 'Chill vibes and cocktails',
    date: '2024-11-16',
    start_time: '18:00',
    end_time: '23:00',
    image_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400',
    is_active: true,
    venue: mockVenues[1],
    price_tiers: [mockPriceTiers[2]],
    created_at: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    venue_id: '3',
    name: 'Electric Dreams Festival',
    description: 'Three stages of electronic music',
    date: '2024-11-20',
    start_time: '20:00',
    end_time: '04:00',
    image_url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400',
    is_active: true,
    venue: mockVenues[2],
    price_tiers: [mockPriceTiers[3]],
    created_at: '2024-01-03T00:00:00Z',
  },
];

// Mock Cover Purchases
export const mockCoverPurchases: CoverPurchase[] = [
  {
    id: '1',
    user_id: '1',
    event_id: '1',
    tier_id: '1',
    quantity: 2,
    total_price: 30.0,
    purchase_date: '2024-11-05T10:30:00Z',
    status: 'confirmed',
    qr_code: 'QR_CODE_DATA_1',
    event: mockCoverEvents[0],
    tier: mockPriceTiers[0],
    venue: mockVenues[0],
  },
  {
    id: '2',
    user_id: '1',
    event_id: '2',
    tier_id: '3',
    quantity: 1,
    total_price: 20.0,
    purchase_date: '2024-11-06T14:20:00Z',
    status: 'confirmed',
    qr_code: 'QR_CODE_DATA_2',
    event: mockCoverEvents[1],
    tier: mockPriceTiers[2],
    venue: mockVenues[1],
  },
];
