import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';

export default function AllProducts() {
  return (
    <main className="all-products">
      <h1>All Products</h1>
      <div className="product-grid">
        {products.map(({ id, name, price, image }) => (
          <div key={id} className="product-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
            <p>&#8377;{price.toFixed(2)}</p>
            <Link className="btn-details" to={`/product/${id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
