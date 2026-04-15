import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Home.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { useCart } from '../context/CartContext';

export const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    const categories = [
        { id: 1, name: "Men", img: "/men_category.png", link: "/Men" },
        { id: 2, name: "Women", img: "/women_category.png", link: "/Women" },
        { id: 3, name: "Kids", img: "/kids_category.png", link: "/Kids" },
        { id: 4, name: "Indie", img: "/indie_category.png", link: "/Indie" },
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                // Slice to get top 4 products for Trending Now. Can reverse to get latest.
                setProducts(res.data.data.slice().reverse().slice(0, 4));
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
            <section className="home-hero">
                <img src="/hero_banner.png" alt="Super Sale" className="hero-img" />
                <div className="hero-overlay glass-panel">
                    <h1 className="hero-title">Elevate Your Style</h1>
                    <p className="hero-subtitle">Discover the new luxury collection. Elegance redefined.</p>
                    <button className="hero-btn">SHOP THE COLLECTION</button>
                    <div className="scroll-indicator">
                        <span>Scroll</span>
                        <div className="line"></div>
                    </div>
                </div>
            </section>

            {/* Category Circles */}
            <section className="categories-section">
                <h2 className="section-header">SHOP BY CATEGORY</h2>
                <div className="categories-flex">
                    {categories.map(cat => (
                        <a href={cat.link} key={cat.id} className="cat-card">
                            <div className="cat-img-wrapper">
                                <img src={cat.img} alt={cat.name} />
                                <div className="cat-overlay"></div>
                            </div>
                            <h3 className="cat-title">{cat.name}</h3>
                            <span className="cat-explore">Explore <span className="arrow">→</span></span>
                        </a>
                    ))}
                </div>
            </section>

            {/* Products Section */}
            <section className="product-section">
                <h2 className="section-header">TRENDING NOW</h2>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>
                ) : (
                    <div className="product-grid">
                        {products.length === 0 ? (
                            <p style={{ textAlign: 'center', width: '100%', color: '#666' }}>No trending products found.</p>
                        ) : (
                            products.map(prod => (
                                <div key={prod._id} className="product-card">
                                    <div className="prod-img-box">
                                        <img src={prod.image} alt={prod.name} />
                                        <span className="discount-tag">50% OFF</span>
                                    </div>
                                    <div className="prod-info">
                                        <h3>{prod.name}</h3>
                                        <div className="price-box">
                                            <span className="current-price">₹{prod.price}</span>
                                            <span className="original-price">₹{prod.mrp}</span>
                                        </div>
                                        <button
                                            className="add-cart-btn"
                                            style={{ marginTop: '10px', width: '100%', padding: '8px', background: '#2c4152', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                            onClick={() => addToCart(prod)}
                                        >
                                            ADD TO CART
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </section>

            {/* Big Bold Sale Banner */}
            <section className="sale-banner">
                <div className="banner-content">
                    <h1>BIG BOLD SALE</h1>
                    <p>50-90% OFF ON TOP BRANDS</p>
                    <button className="shop-now-btn">SHOP NOW</button>
                </div>
            </section>

            <Footer />
        </div>
    );
};


