import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import './App.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, totalPrice: 0, uniqueProducts: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch all products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Search products
  const handleSearch = async (e) => {
    e.preventDefault();
    setShowCart(false);
    if (!searchQuery.trim()) {
      return fetchProducts();
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/products/search?q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Error searching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // View single product details
  const handleViewDetails = async (id) => {
    try {
      const res = await fetch(`${API_URL}/products/${id}`);
      const data = await res.json();
      setSelectedProduct(data);
    } catch (err) {
      console.error('Error fetching product details:', err);
    }
  };

  // Fetch cart & summary
  const fetchCartData = async () => {
    try {
      const [cartRes, summaryRes] = await Promise.all([
        fetch(`${API_URL}/cart`),
        fetch(`${API_URL}/cart/summary`),
      ]);
      const cartData = await cartRes.json();
      const summaryData = await summaryRes.json();
      setCart(cartData);
      setSummary(summaryData);
    } catch (err) {
      console.error('Error fetching cart data:', err);
    }
  };

  // Add item to cart
  const handleAddToCart = async (product) => {
    try {
      await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1,
        }),
      });
      fetchCartData();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  // Update item quantity
  const handleUpdateQty = async (id, quantity) => {
    try {
      await fetch(`${API_URL}/cart/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      fetchCartData();
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  // Delete single item
  const handleDeleteItem = async (id) => {
    try {
      await fetch(`${API_URL}/cart/${id}`, { method: 'DELETE' });
      fetchCartData();
    } catch (err) {
      console.error('Error deleting item:', err);
    }
  };

  // Clear entire cart
  const handleClearCart = async () => {
    try {
      await fetch(`${API_URL}/cart`, { method: 'DELETE' });
      fetchCartData();
    } catch (err) {
      console.error('Error clearing cart:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCartData();
  }, []);

  return (
    <div className="app">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearch}
        summary={summary}
        showCart={showCart}
        onToggleCart={() => setShowCart((prev) => !prev)}
      />

      <main className="main-content">
        {showCart ? (
          <Cart
            cart={cart}
            summary={summary}
            onUpdateQty={handleUpdateQty}
            onDeleteItem={handleDeleteItem}
            onClearCart={handleClearCart}
          />
        ) : (
          <ProductList
            products={products}
            loading={loading}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
          />
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default App;