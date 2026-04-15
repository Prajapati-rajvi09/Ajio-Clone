import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Indie.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { useCart } from '../context/CartContext';

export const Indie = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                const filtered = res.data.data.filter(p => p.category === 'Indie');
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

            {/* Indie Hero */}
            <section className="indie-hero">
                <img src="https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=1600&q=80" alt="Indie Fashion" />
                <div className="indie-overlay">
                    <h2>HANDCRAFTED HERITAGE</h2>
                    <p>CELEBRATING INDIAN ARTISANS</p>
                    <button className="indie-btn">EXPLORE COLLECTION</button>
                </div>
            </section>

            {/* Dynamic Products Grid */}
            <section className="indie-grid-section">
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

            {/* Artist Spotlight (Static) */}
            <section className="spotlight-section">
                <h3>ARTIST SPOTLIGHT</h3>
                <div className="spotlight-content">
                    <img src="https://lilatravelindia.com/wp-content/uploads/2023/04/hand-block-printing-2.jpg" alt="Artisan" />
                    <div className="spotlight-info">
                        <h4>Bagru Printing</h4>
                        <p>Rajasthan's centuries-old tradition of natural dyeing and hand-block printing.</p>
                        <button className="read-more-btn">READ MORE</button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};
