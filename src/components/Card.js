import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const ViewProducts = () => {
  const [products, setProducts]=useState([]);
  const nav=useNavigate();
  useEffect(() => {
    fetchProducts();
  }, []);
  const fetchProducts=async() => {
    try {
      const res = await axios.get('http://localhost:4000/view');
      setProducts(res.data);
    } catch (err) {
      console.error("error:",err);
    }
  };

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="cards">
        {products.map((product) => (
          <div className="card" key={product._id} onClick={() =>nav(`/product/${product._id}`)}>
            <img 
              src={`http://localhost:4000/${product.photo}`} 
              alt={product.name} 
              style={{ width: '100%',height:'200px',objectFit:'cover',borderRadius:'10px' }}
            />
            <h3>{product.name}</h3>
            <p>Price:${product.price}</p>
            <button 
              onClick={(e) => {
                e.preventDefault();
                nav(`/product/${product._id}`);
              }}
              className="button"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewProducts;
