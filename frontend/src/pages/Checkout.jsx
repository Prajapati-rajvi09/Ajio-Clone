import React, { useState } from 'react';
import './Checkout.css';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/Footer';
import { useCart } from '../context/CartContext';
import { CheckCircle, CreditCard, Truck, MapPin, ChevronRight, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, clearCart } = useCart();
    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
    const navigate = useNavigate();

    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    if (cart.length === 0 && step !== 3) {
        return (
            <div className="empty-checkout">
                <Navbar />
                <div className="empty-content">
                    <ShoppingBag size={64} />
                    <h2>Your bag is empty</h2>
                    <p>Add some items to your bag to proceed with checkout.</p>
                    <button onClick={() => navigate('/')}>Go Shopping</button>
                </div>
                <Footer />
            </div>
        );
    }

    const handlePlaceOrder = () => {
        setStep(3);
        setTimeout(() => {
            clearCart();
        }, 100);
    };

    return (
        <div className="checkout-page">
            <Navbar />

            <main className="checkout-container">
                {step < 3 && (
                    <div className="checkout-steps">
                        <div className={`step-item ${step >= 1 ? 'active' : ''}`}>
                            <span className="step-num">1</span>
                            <span className="step-label">Shipping</span>
                        </div>
                        <div className="step-divider"></div>
                        <div className={`step-item ${step >= 2 ? 'active' : ''}`}>
                            <span className="step-num">2</span>
                            <span className="step-label">Payment</span>
                        </div>
                    </div>
                )}

                <div className="checkout-grid">
                    {step === 1 && (
                        <div className="checkout-form-section">
                            <div className="premium-card checkout-card">
                                <h3><MapPin size={20} /> Shipping Address</h3>
                                <div className="form-grid">
                                    <input type="text" placeholder="Full Name" className="checkout-input span-2" />
                                    <input type="text" placeholder="Email Address" className="checkout-input span-2" />
                                    <input type="text" placeholder="Phone Number" className="checkout-input span-2" />
                                    <input type="text" placeholder="Apartment, suite, etc." className="checkout-input span-2" />
                                    <input type="text" placeholder="City" className="checkout-input" />
                                    <input type="text" placeholder="Postal Code" className="checkout-input" />
                                </div>
                                <button className="proceed-btn" onClick={() => setStep(2)}>
                                    Continue to Payment <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="checkout-form-section">
                            <div className="premium-card checkout-card">
                                <h3><CreditCard size={20} /> Payment Method</h3>
                                <div className="payment-options">
                                    <div className="pay-option active">
                                        <input type="radio" checked readOnly />
                                        <div className="pay-label">
                                            <strong>Credit / Debit Card</strong>
                                            <span>Secure transaction with SSL</span>
                                        </div>
                                        <div className="card-icons">
                                            <CreditCard size={24} />
                                        </div>
                                    </div>
                                    <div className="pay-option">
                                        <input type="radio" readOnly />
                                        <div className="pay-label">
                                            <strong>UPI / Netbanking</strong>
                                            <span>Instant verification</span>
                                        </div>
                                    </div>
                                    <div className="pay-option">
                                        <input type="radio" readOnly />
                                        <div className="pay-label">
                                            <strong>Cash on Delivery</strong>
                                            <span>Pay at your doorstep</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="payment-card-form">
                                    <input type="text" placeholder="Card Number" className="checkout-input span-2" />
                                    <div className="form-grid">
                                        <input type="text" placeholder="MM / YY" className="checkout-input" />
                                        <input type="text" placeholder="CVV" className="checkout-input" />
                                    </div>
                                </div>
                                <button className="proceed-btn place-order" onClick={handlePlaceOrder}>
                                    Place Order - ₹{total.toFixed(0)}
                                </button>
                                <button className="back-link" onClick={() => setStep(1)}>Go back to shipping</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="success-section">
                            <div className="success-anim">
                                <CheckCircle size={100} color="#10b981" />
                            </div>
                            <h1>Order Placed Successfully!</h1>
                            <p>Thank you for your purchase. Your order #AJ-{Math.floor(Math.random() * 1000000)} is being processed.</p>
                            <div className="success-actions">
                                <button className="main-btn" onClick={() => navigate('/')}>Continue Shopping</button>
                                <button className="sec-btn">Track Order</button>
                            </div>
                        </div>
                    )}

                    {step < 3 && (
                        <aside className="order-summary-sidebar">
                            <div className="premium-card summary-card">
                                <h3>Order Summary</h3>
                                <div className="summary-items">
                                    {cart.map(item => (
                                        <div key={item._id} className="summary-item">
                                            <div className="item-thumb">
                                                <img src={item.image} alt={item.name} />
                                                <span className="qty-tag">{item.quantity}</span>
                                            </div>
                                            <div className="item-info">
                                                <h4>{item.name}</h4>
                                                <span>₹{item.price}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="summary-divider"></div>
                                <div className="summary-line">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal}</span>
                                </div>
                                <div className="summary-line">
                                    <span>Shipping</span>
                                    <span className="free">FREE</span>
                                </div>
                                <div className="summary-line">
                                    <span>Tax estimate</span>
                                    <span>₹{tax.toFixed(0)}</span>
                                </div>
                                <div className="summary-total">
                                    <span>Total</span>
                                    <span>₹{total.toFixed(0)}</span>
                                </div>
                                <div className="shipping-info">
                                    <Truck size={16} />
                                    <span>Estimated delivery in 3-5 business days</span>
                                </div>
                            </div>
                        </aside>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Checkout;
