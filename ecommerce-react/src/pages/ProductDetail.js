import React from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../CartContext';
import products from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id));
  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.name} />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p className="price">&#8377;{product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <button className="btn-add" onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

