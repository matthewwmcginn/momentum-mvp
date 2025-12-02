# PawDash - Pet Delivery App

A DoorDash-like mobile application focused on delivering dog food and pet supplies. Built with React Native (Expo) and Express.js.

## Features

- **Product Browsing**: Browse pet products by category (Food, Treats, Toys, Accessories, Health, Grooming)
- **Shopping Cart**: Add items to cart, adjust quantities, and view totals
- **Order Placement**: Place orders with delivery address
- **Order Tracking**: View order history and track delivery status
- **Responsive Design**: Modern, dark-themed UI optimized for mobile

## Tech Stack

### Frontend (Mobile App)
- **React Native** with Expo
- **Expo Router** for navigation
- **TypeScript** for type safety
- **Context API** for state management
- **React Native Vector Icons** (@expo/vector-icons)

### Backend (API)
- **Node.js** with Express
- **CORS** for cross-origin requests
- **UUID** for unique ID generation
- RESTful API architecture

## Project Structure

```
momentum-mvp/
├── mobile/                    # React Native app
│   ├── app/                   # App screens (Expo Router)
│   │   ├── (auth)/           # Authentication screens
│   │   ├── (tabs)/           # Main tab screens
│   │   │   ├── index.tsx     # Product browsing (Shop)
│   │   │   ├── marketplace.tsx # Shopping cart
│   │   │   ├── my-covers.tsx  # Order history
│   │   │   └── profile.tsx    # User profile
│   │   └── _layout.tsx       # Root layout
│   ├── components/           # Reusable components
│   │   └── ProductCard.tsx   # Product display card
│   ├── contexts/            # React contexts
│   │   └── CartContext.tsx  # Shopping cart state
│   ├── lib/                 # Utilities and data
│   │   ├── types.ts         # TypeScript interfaces
│   │   ├── petData.ts       # Mock product data
│   │   └── mockData.ts      # Legacy mock data
│   └── package.json
│
└── backend/                  # Express API server
    ├── server.js            # Main server file
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Emulator

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The API will run on `http://localhost:3000`

### Mobile App Setup

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npm start
```

4. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your device

## API Endpoints

### Products
- `GET /api/products` - Get all products (optional query: `?category=food`)
- `GET /api/products/:id` - Get single product

### Orders
- `GET /api/orders` - Get all orders (optional query: `?user_id=1`)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id` - Update order status

### Users
- `GET /api/users/:id` - Get user by ID

### Example: Create Order

```bash
POST /api/orders
Content-Type: application/json

{
  "user_id": "1",
  "items": [
    {
      "product_id": "1",
      "quantity": 2
    }
  ],
  "delivery_address": {
    "street": "123 Main St",
    "city": "Austin",
    "state": "TX",
    "zip_code": "78701"
  }
}
```

## Features Breakdown

### 1. Product Browsing (Shop Tab)
- View all products or filter by category
- See product details (name, price, brand, rating)
- Quick add to cart from product cards
- Visual stock indicators

### 2. Shopping Cart
- View all items in cart
- Adjust quantities with +/- buttons
- Remove items from cart
- See price breakdown (subtotal, delivery fee, tax, total)
- Proceed to checkout

### 3. Order History
- View past and current orders
- Track order status (Confirmed, Preparing, Out for Delivery, Delivered)
- See order details (items, address, timing, total)
- Visual status indicators with icons

### 4. State Management
- CartContext provides cart functionality across the app
- Persistent cart state during session
- Real-time cart count badge

## Data Models

### Product
```typescript
{
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'food' | 'treats' | 'toys' | 'accessories' | 'health' | 'grooming';
  image_url: string;
  in_stock: boolean;
  brand: string;
  weight?: string;
  rating: number;
  review_count: number;
}
```

### Order
```typescript
{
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
```

## Future Enhancements

- [ ] User authentication with Supabase
- [ ] Real-time order tracking with maps
- [ ] Payment integration (Stripe)
- [ ] Push notifications for order updates
- [ ] Product search functionality
- [ ] User reviews and ratings
- [ ] Favorite products
- [ ] Delivery scheduling
- [ ] Multiple delivery addresses
- [ ] Promo codes and discounts
- [ ] Database integration (PostgreSQL with Supabase)

## Development Notes

- The app currently uses mock data for products and orders
- Backend uses in-memory storage (data resets on server restart)
- For production, integrate with a real database (PostgreSQL, MongoDB, etc.)
- Add authentication before deploying
- Implement proper error handling and validation
- Add rate limiting and security middleware

## License

MIT

## Author

Built with Claude Code
