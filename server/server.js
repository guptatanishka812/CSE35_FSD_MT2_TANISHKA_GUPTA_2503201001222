const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory cart storage
let cart = [];

// Base URL for DummyJSON
const DUMMY_API = 'https://dummyjson.com/products';

// ==========================================
// PRODUCT APIs
// ==========================================

// 1. GET /products/search?q=phone -> Search products
// Note: Place specific routes like /search BEFORE /:id
app.get('/products/search', async (req, res) => {
  try {
    const query = req.query.q || '';
    const response = await fetch(`${DUMMY_API}/search?q=${encodeURIComponent(query)}`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search products' });
  }
});

// 2. GET /products -> Get all products
app.get('/products', async (req, res) => {
  try {
    const response = await fetch(DUMMY_API);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// 3. GET /products/:id -> Get product by id
app.get('/products/:id', async (req, res) => {
  try {
    const response = await fetch(`${DUMMY_API}/${req.params.id}`);
    if (!response.ok) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product details' });
  }
});

// ==========================================
// CART APIs
// ==========================================

// 4. GET /cart/summary -> Cart summary
// Note: Place /summary before any dynamic /cart/:id routes
app.get('/cart/summary', (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json({
    totalItems,
    totalPrice: Number(totalPrice.toFixed(2)),
    uniqueProducts: cart.length,
  });
});

// 5. GET /cart -> Show cart
app.get('/cart', (req, res) => {
  res.json(cart);
});

// 6. POST /cart -> Add item to cart
app.post('/cart', (req, res) => {
  const { id, title, price, thumbnail, quantity = 1 } = req.body;

  if (!id || !title || price === undefined) {
    return res.status(400).json({ error: 'Product id, title, and price are required' });
  }

  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id, title, price, thumbnail, quantity });
  }

  res.status(201).json({ message: 'Item added to cart', cart });
});

// 7. PUT /cart/:id -> Update item quantity
app.put('/cart/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);
  const { quantity } = req.body;

  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  if (quantity <= 0) {
    cart.splice(itemIndex, 1);
  } else {
    cart[itemIndex].quantity = quantity;
  }

  res.json({ message: 'Cart updated', cart });
});

// 8. DELETE /cart/:id -> Delete specific item
app.delete('/cart/:id', (req, res) => {
  const productId = parseInt(req.params.id, 10);
  const initialLength = cart.length;
  cart = cart.filter((item) => item.id !== productId);

  if (cart.length === initialLength) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  res.json({ message: 'Item removed from cart', cart });
});

// 9. DELETE /cart/ -> Delete entire cart
app.delete('/cart', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared', cart });
});

app.listen(PORT, () => {
  console.log(`Express backend running on http://localhost:${PORT}`);
});