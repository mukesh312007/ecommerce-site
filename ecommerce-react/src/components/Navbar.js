import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartItems } = useCart();

  const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="logo"><Link to="/">MyShop</Link></div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li>
          <Link to="/cart">
            Cart {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
