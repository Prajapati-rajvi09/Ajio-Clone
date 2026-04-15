import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Kids.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { useCart } from '../context/CartContext';

export const Kids = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                const filtered = res.data.data.filter(p => p.category === 'Kids');
                setProducts(filtered);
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

            {/* Hero Section */}
            <section className="kids-hero">
                <img src="https://img.freepik.com/free-photo/portrait-shocked-little-girl-hat-skirt_171337-13779.jpg?semt=ais_hybrid&w=740&q=80" alt="Kids Fashion" />
                <div className="hero-kids-text">
                    <h2>LITTLE TRENDSETTERS</h2>
                    <p>FUN & FASHION FOR LITTLE ONES</p>
                    <button className="kids-btn">SHOP KIDS</button>
                </div>
            </section>

            {/* Dynamic Products Grid */}
            <section className="kids-categories-section">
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

            {/* Toy Section Banner (Static) */}
            <div className="toy-banner">
                <h3>TOYS & ACCESSORIES</h3>
                <p>Everything they need to play</p>
                <div className="toys-images">
                    <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=300&q=80" alt="Toys" />
                    <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=300&q=80" alt="Toys" />
                </div>
            </div>

            <Footer />
        </div>
    );
};
