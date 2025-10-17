import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h2>Products</h2>
      <div className="products-grid">
        {products.map(p => (
          <div key={p.id}>
            <img src={p.image} alt={p.title} width="100" />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
            <Link to={`/products/${p.id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
