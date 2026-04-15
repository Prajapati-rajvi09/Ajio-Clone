import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Women.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { useCart } from '../context/CartContext';

export const Women = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                const filtered = res.data.data.filter(p => p.category === 'Women');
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

            {/* Hero Banner */}
            <section className="women-hero">
                <img src="https://asset7.ckassets.com/blog/wp-content/uploads/sites/5/2021/12/Womens-Clothing.jpg" alt="Women's Fashion" />
                <div className="banner-content-center">
                    <h2>ELEGANCE REDEFINED</h2>
                    <p>NEW ARRIVALS AT 50% OFF</p>
                    <button className="cta-btn-white">DISCOVER MORE</button>
                </div>
            </section>

            {/* Offer Strip */}
            <div className="offer-banner-pink">
                <p>FLASH SALE: BUY 2 GET 1 FREE ON TOPS</p>
            </div>

            {/* Dynamic Products Grid */}
            <section className="featured-section">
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

            {/* Ethnic Highlight (Static) */}
            <section className="highlight-section">
                <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80" alt="Ethnic Wear" className="highlight-bg" />
                <div className="highlight-box">
                    <h3>ETHNIC ELEGANCE</h3>
                    <p>Handpicked styles for the festive season.</p>
                    <button className="cta-btn-black">SHOP ETHNIC</button>
                </div>
            </section>

            <Footer />
        </div>
    );
};
