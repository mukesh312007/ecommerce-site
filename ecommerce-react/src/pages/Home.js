import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';

export default function Home() {
  const featured = products.slice(0, 6);
  const sliderRef = useRef(null);
  const [scrollX, setScrollX] = useState(0);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setScrollX((prev) => {
        const next = prev + 220;
        if (next >= featured.length * 220) return 0;
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [featured.length]);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({
        left: scrollX,
        behavior: 'smooth',
      });
    }
  }, [scrollX]);

  return (
    <main className="home fade-in">
      {/* Welcome */}
      <section className="welcome">
        <h1>Welcome to <span className="shop-name">My Shop</span> </h1>
        <p>Discover top deals, trending fashion, and handpicked collections.</p>
      </section>

<section className="main">
  <div className="hero-content">
    <h2>Style that Speaks</h2>
    <p>Find your look with us.</p>
    <Link className="btn-hero" to="/products">Shop Now</Link>
  </div>

  <div className="hero-tiles">
    <div className="tile">
      <img src="https://as2.ftcdn.net/jpg/03/72/57/59/1000_F_372575910_pWoG31HF0x1m2EZvm54INJ0JkA4wZUUE.jpg" alt="Free Shipping" />
      <h3>Free Shipping</h3>
      <p>On all orders over $50</p>
    </div>
    <div className="tile">
      <img src="https://static.vecteezy.com/system/resources/previews/005/747/556/large_2x/24-hours-customer-service-icon-24-7-support-icon-sign-button-customer-service-icon-vector.jpg" alt="Support" />
      <h3>24/7 Support</h3>
      <p>We’re here to help anytime</p>
    </div>
    <div className="tile">
      <img src="https://th.bing.com/th/id/OIP.e7dULZ-odFHnzqajt1jJeQHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="New Arrivals" />
      <h3>New Arrivals</h3>
      <p>Check out the latest trends</p>
    </div>
  </div>
</section>


      {/* Auto-scroll featured slider */}
      <section className="/nfeatured-section">
        <h2>.</h2>
        <div className="horizontal-slider auto-scroll" ref={sliderRef}>
          {featured.map(({ id, name, price, image }) => (
            <div key={id} className="product-card horizontal">
              <img src={image} alt={name} />
              <h3>{name}</h3>
              <p>&#8377;{price.toFixed(2)}</p>
              <Link className="btn-details" to={`/product/&#8377;{id}`}>View Details</Link>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
