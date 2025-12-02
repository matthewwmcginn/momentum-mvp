const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data storage (in production, use a real database)
let products = [
  {
    id: '1',
    name: 'Premium Adult Dog Food',
    description: 'High-quality protein-rich dry food for adult dogs. Made with real chicken and wholesome grains.',
    price: 49.99,
    category: 'food',
    image_url: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400',
    in_stock: true,
    brand: 'PawsNutrition',
    weight: '30 lbs',
    rating: 4.8,
    review_count: 342,
  },
  {
    id: '2',
    name: 'Puppy Growth Formula',
    description: 'Specially formulated for growing puppies with DHA for brain development.',
    price: 39.99,
    category: 'food',
    image_url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
    in_stock: true,
    brand: 'PawsNutrition',
    weight: '15 lbs',
    rating: 4.9,
    review_count: 521,
  },
  {
    id: '3',
    name: 'Natural Training Treats',
    description: 'Small, soft training treats made with real chicken.',
    price: 12.99,
    category: 'treats',
    image_url: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400',
    in_stock: true,
    brand: 'TreatTime',
    weight: '1 lb',
    rating: 4.6,
    review_count: 892,
  },
];

let orders = [];
let users = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
  },
];

// Routes

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'PawDash API is running',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      orders: '/api/orders',
      users: '/api/users'
    }
  });
});

// Get all products
app.get('/api/products', (req, res) => {
  const { category } = req.query;

  let filteredProducts = products;

  if (category && category !== 'all') {
    filteredProducts = products.filter(p => p.category === category);
  }

  res.json({ success: true, data: filteredProducts });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);

  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }

  res.json({ success: true, data: product });
});

// Get all orders for a user
app.get('/api/orders', (req, res) => {
  const { user_id } = req.query;

  let filteredOrders = orders;

  if (user_id) {
    filteredOrders = orders.filter(o => o.user_id === user_id);
  }

  res.json({ success: true, data: filteredOrders });
});

// Get single order
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  res.json({ success: true, data: order });
});

// Create new order
app.post('/api/orders', (req, res) => {
  const { user_id, items, delivery_address } = req.body;

  // Validate required fields
  if (!user_id || !items || !delivery_address) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: user_id, items, delivery_address'
    });
  }

  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const product = products.find(p => p.id === item.product_id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const deliveryFee = 5.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + deliveryFee + tax;

  // Create order
  const order = {
    id: uuidv4(),
    user_id,
    items: items.map(item => {
      const product = products.find(p => p.id === item.product_id);
      return {
        product,
        quantity: item.quantity,
      };
    }),
    delivery_address,
    subtotal: Number(subtotal.toFixed(2)),
    delivery_fee: deliveryFee,
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2)),
    status: 'confirmed',
    created_at: new Date().toISOString(),
    estimated_delivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours
  };

  orders.push(order);

  res.status(201).json({ success: true, data: order });
});

// Update order status
app.patch('/api/orders/:id', (req, res) => {
  const { status } = req.body;
  const order = orders.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  if (status) {
    order.status = status;
  }

  res.json({ success: true, data: order });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }

  res.json({ success: true, data: user });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`PawDash API server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} for API info`);
});
