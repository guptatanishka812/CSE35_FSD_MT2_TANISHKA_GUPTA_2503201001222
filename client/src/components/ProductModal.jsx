import React from 'react';

function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <img src={product.thumbnail} alt={product.title} />
        <h2>{product.title}</h2>
        <p className="category">{product.category} • {product.brand}</p>
        <p className="description">{product.description}</p>
        <p className="modal-price">${product.price}</p>
        <button className="btn-primary" onClick={() => {
          onAddToCart(product);
          onClose();
        }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductModal;