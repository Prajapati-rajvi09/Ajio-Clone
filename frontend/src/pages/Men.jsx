import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Men.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { useCart } from '../context/CartContext';

export const Men = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        // Filter for 'Men' category
        const menProducts = res.data.data.filter(p => p.category === 'Men');
        setProducts(menProducts);
        setLoading(false);
      } catch (err) {
        console.error("Fetch error:", err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="ajio-container">
      <Navbar />

      {/* Main Hero Banner */}
      <section className="men-hero">
        <img src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=1600&q=80" alt="Men's Fashion" />
        <div className="banner-content-left">
          <h2>MEN'S EXCLUSIVE</h2>
          <p>UP TO 70% OFF</p>
          <button className="cta-btn">SHOP COLLECTION</button>
        </div>
      </section>

      {/* Bank Offer Bar */}
      <div className="bank-offer-strip">
        <p>EXTRA 10% OFF ON CARDS | USE CODE: AJIO10</p>
      </div>

      {/* Dynamic Products Grid */}
      <section className="grid-section">
        <h3 className="section-title">TRENDING NOW</h3>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>
        ) : (
          <div className="products-grid">
            {products.length === 0 ? (
              <p style={{ textAlign: 'center', width: '100%' }}>No products found in this category.</p>
            ) : (
              products.map(p => (
                <div key={p._id} className="product-item-card">
                  <div className="product-img-wrapper">
                    <img src={p.image} alt={p.name} />
                  </div>
                  <div className="product-info-box">
                    <h4>{p.name}</h4>
                    <p className="prod-desc">{p.description}</p>
                    <div className="price-tag">
                      <span className="current-price">₹{p.price}</span>
                      <span className="old-price">₹{p.mrp}</span>
                    </div>
                    <button className="add-cart-btn" onClick={() => addToCart(p)}>ADD TO CART</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};
