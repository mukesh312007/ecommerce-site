import React from 'react';
import { useCart } from '../CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  if (!cart) return <p>Loading...</p>; // optional guard

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return <div className="cart-empty">Your cart is empty.</div>;
  }

  return (
    <main className="cart-page">
      <h1>Your Cart</h1>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-info">
              <h3>{item.name}</h3>
              <p>Price: &#8377;{item.price.toFixed(2)}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
            <button className="btn-remove" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="total">Total: &#8377;{total.toFixed(2)}</div>
    </main>
  );
}
