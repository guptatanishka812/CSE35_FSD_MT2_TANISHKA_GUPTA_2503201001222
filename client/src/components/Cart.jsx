import React from 'react';

function Cart({ cart, summary, onUpdateQty, onDeleteItem, onClearCart }) {
  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Shopping Cart</h2>
        <p className="status-text">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <button className="btn-danger" onClick={onClearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.title} />
            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p>${item.price} each</p>
            </div>
            <div className="quantity-controls">
              <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
            </div>
            <div className="cart-item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            <button className="btn-danger-outline" onClick={() => onDeleteItem(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Cart Summary</h3>
        <p>Unique Products: <strong>{summary.uniqueProducts}</strong></p>
        <p>Total Items: <strong>{summary.totalItems}</strong></p>
        <p className="summary-total">Total Price: <strong>${summary.totalPrice}</strong></p>
      </div>
    </div>
  );
}

export default Cart;