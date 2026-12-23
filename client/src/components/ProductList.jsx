import React from 'react';

function ProductList({ products, onAddToCart, onViewDetails, loading }) {
  if (loading) {
    return <p className="status-text">Loading products...</p>;
  }

  if (products.length === 0) {
    return <p className="status-text">No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <img
            src={product.thumbnail}
            alt={product.title}
            onClick={() => onViewDetails(product.id)}
          />
          <div className="product-info">
            <h3 onClick={() => onViewDetails(product.id)}>{product.title}</h3>
            <p className="price">${product.price}</p>
            <div className="card-actions">
              <button className="btn-secondary" onClick={() => onViewDetails(product.id)}>
                Details
              </button>
              <button className="btn-primary" onClick={() => onAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;