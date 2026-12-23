import React from 'react';

function Navbar({ searchQuery, onSearchChange, onSearchSubmit, summary, onToggleCart, showCart }) {
  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={() => showCart && onToggleCart()}>
        SimpleShop
      </div>

      <form className="search-form" onSubmit={onSearchSubmit}>
        <input
          type="text"
          placeholder="Search products (e.g., phone)..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <button className="cart-toggle-btn" onClick={onToggleCart}>
        {showCart ? 'Back to Products' : `Cart (${summary.totalItems}) - $${summary.totalPrice}`}
      </button>
    </header>
  );
}

export default Navbar;