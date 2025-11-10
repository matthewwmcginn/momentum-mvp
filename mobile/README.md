# Momentum MVP - Mobile App

A React Native mobile application built with Expo and Expo Router for the Momentum platform.

## Project Structure

```
mobile/
├── app/                          # Expo Router app directory
│   ├── (auth)/                   # Authentication screens group
│   │   ├── _layout.tsx          # Auth layout
│   │   ├── login.tsx            # Login screen
│   │   └── signup.tsx           # Signup screen
│   ├── (tabs)/                   # Main app tabs group
│   │   ├── _layout.tsx          # Tabs layout with bottom navigation
│   │   ├── index.tsx            # Social Map screen
│   │   ├── marketplace.tsx      # Marketplace screen
│   │   ├── my-covers.tsx        # My Covers screen
│   │   └── profile.tsx          # Profile screen
│   └── _layout.tsx              # Root layout
├── components/                   # Reusable UI components
│   ├── VenueCard.tsx            # Venue card component for Social Map
│   ├── CoverListing.tsx         # Cover event listing component
│   ├── ResaleListing.tsx        # Resale listing component
│   └── QRCodeDisplay.tsx        # QR code display component
├── lib/                          # Utility libraries and helpers
│   ├── types.ts                 # TypeScript type definitions
│   ├── mockData.ts              # Mock data for development
│   ├── supabase.ts              # Supabase client (placeholder)
│   └── stripe.ts                # Stripe integration (placeholder)
└── assets/                       # Static assets (images, fonts, etc.)
```

## Features

### Authentication
- **Login Screen**: Email and password authentication (currently mocked)
- **Signup Screen**: User registration with name, email, and password

### Main Tabs

#### 1. Social Map (Lock-Ins)
- Displays venues with active lock-ins
- Shows momentum rating (low/medium/high) based on activity
- Lists friends who are currently checked in at each venue
- Uses mocked data for venues, lock-ins, and friends

#### 2. Marketplace
- Browse available cover events
- View event details including venue, date, time, and pricing
- See price tiers for each event
- Click on events to view more details (placeholder)

#### 3. My Covers
- View purchased cover tickets
- Display ticket status (confirmed, pending, used, refunded)
- Show QR codes for confirmed tickets in a modal
- Empty state when no covers are purchased

#### 4. Profile
- Display user information (name, email, avatar, phone)
- Settings menu with placeholders for:
  - Edit Profile
  - Payment Methods
  - Notifications
  - Privacy & Security
- About section (Help & Support, Terms of Service, Privacy Policy)
- Logout functionality

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for macOS) or Android Emulator

### Installation

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm start
```

Run on specific platforms:
```bash
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web browser
```

### Development Notes

#### Mock Data
All data is currently mocked in `lib/mockData.ts`. This includes:
- Users (with the current user being the first in the list)
- Venues with lock-in information
- Cover events with price tiers
- Cover purchases

#### Navigation Flow
1. App starts at login screen (`(auth)/login`)
2. Login/Signup buttons navigate to the main tabs (`(tabs)`)
3. Logout button in Profile returns to login screen

#### Future Integration
The following are placeholders ready for real implementation:
- **Supabase**: Replace mock data with actual Supabase queries in `lib/supabase.ts`
- **Stripe**: Implement payment processing in `lib/stripe.ts`
- **Authentication**: Connect login/signup to Supabase Auth
- **QR Codes**: Generate actual QR codes using a library like `react-native-qrcode-svg`

## TypeScript Types

All TypeScript interfaces are defined in `lib/types.ts`:
- `User` - User profile information
- `Venue` - Venue details
- `VenueWithLockIns` - Venue with lock-in data for Social Map
- `LockIn` - User check-in at a venue
- `CoverEvent` - Cover event details
- `PriceTier` - Pricing tiers for events
- `CoverPurchase` - User's purchased covers
- `ResaleListing` - Cover resale listings

## Styling

The app uses a dark theme with:
- Black background (`#000`)
- Dark gray cards (`#1a1a1a`)
- Blue accent color (`#007AFF`)
- Status colors: green (confirmed), yellow (pending), red (error/refunded)

## Next Steps

1. Configure Supabase URL and anon key in `lib/supabase.ts`
2. Implement authentication with Supabase Auth
3. Replace mock data with Supabase queries
4. Implement Stripe payment integration
5. Add actual QR code generation
6. Implement map view for Social Map screen
7. Add real-time updates for lock-ins
8. Implement cover resale functionality

## License

Proprietary - All rights reserved
