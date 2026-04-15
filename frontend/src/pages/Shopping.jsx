import React from 'react';
import './Shopping.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

import { useNavigate } from 'react-router-dom';

const Shopping = () => {
    const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
    const navigate = useNavigate();

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

    return (
        <div className="shopping-container">
            <Navbar />

            <main className="shopping-main">
                <div className="shopping-header">
                    <div className="header-text">
                        <h1>Shopping Bag</h1>
                        <p>{cart.reduce((total, item) => total + (item.quantity || 1), 0)} items ready for checkout</p>
                    </div>
                    {cart.length > 0 && (
                        <button className="btn-empty" onClick={() => {
                            if (window.confirm('Are you sure you want to empty your bag?')) {
                                clearCart();
                            }
                        }}>
                            <Trash2 size={16} /> Empty Bag
                        </button>
                    )}
                </div>

                {cart.length > 0 ? (
                    <div className="cart-layout">
                        <div className="cart-items-section">
                            {cart.map((item, idx) => (
                                <div key={item._id || idx} className="premium-cart-card">
                                    <div className="item-image-box">
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className="item-details">
                                        <div className="item-header">
                                            <div>
                                                <h3>{item.name}</h3>
                                                <span className="item-cat">{item.category}</span>
                                            </div>
                                            <button className="remove-btn" onClick={() => removeFromCart(item._id)}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                        <div className="item-footer">
                                            <div className="qty-control">
                                                <button className="qty-btn" onClick={() => updateQuantity(item._id, -1)}><Minus size={14} /></button>
                                                <span>{item.quantity || 1}</span>
                                                <button className="qty-btn" onClick={() => updateQuantity(item._id, 1)}><Plus size={14} /></button>
                                            </div>
                                            <div className="item-price">
                                                <span className="price-label">Price</span>
                                                <span className="price-val">₹{item.price * (item.quantity || 1)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary-section">
                            <div className="summary-card">
                                <h3>Order Summary</h3>
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{totalAmount}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span className="free">FREE</span>
                                </div>
                                <div className="summary-row">
                                    <span>Tax estimate (5%)</span>
                                    <span>₹{(totalAmount * 0.05).toFixed(0)}</span>
                                </div>
                                <div className="summary-total">
                                    <span>Order Total</span>
                                    <span>₹{(totalAmount * 1.05).toFixed(0)}</span>
                                </div>
                                <button className="checkout-btn" onClick={() => navigate('/checkout')}>
                                    Proceed to Checkout <ArrowRight size={18} />
                                </button>
                                <p className="secure-text">🔒 Secure Checkout Guaranteed</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="empty-cart-view">
                        <div className="empty-lottie-placeholder">
                            <ShoppingBag size={80} strokeWidth={1} />
                        </div>
                        <h2>Your bag is currently empty</h2>
                        <p>Discover our latest arrivals and find something you'll love.</p>
                        <button className="continue-btn" onClick={() => window.location.href = '/'}>
                            Explore Trends
                        </button>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Shopping;
