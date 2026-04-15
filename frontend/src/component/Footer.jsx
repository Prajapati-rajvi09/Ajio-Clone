import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer className="footer-main">
            <div className="footer-container">
                {/* Customer Care Section */}
                <div className="footer-column">
                    <h4>Customer Care</h4>
                    <ul>
                        <li>Track Your Order</li>
                        <li>Returns</li>
                        <li>Cancellations</li>
                        <li>Payments</li>
                        <li>Customer Care</li>
                    </ul>
                </div>

                {/* Shop Section */}
                <div className="footer-column">
                    <h4>Shop By</h4>
                    <ul>
                        <li><Link to="/Men">Men</Link></li>
                        <li><Link to="/Women">Women</Link></li>
                        <li><Link to="/Kids">Kids</Link></li>
                        <li><Link to="/Indie">Indie</Link></li>
                        <li>Stores</li>
                    </ul>
                </div>

                {/* About Section */}
                <div className="footer-column">
                    <h4>About Us</h4>
                    <ul>
                        <li>Who We Are</li>
                        <li>Join Our Team</li>
                        <li>Terms & Conditions</li>
                        <li>Fees & Payments</li>
                    </ul>
                </div>

                {/* Social Section */}
                <div className="footer-column">
                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <span>Facebook</span>
                        <span>Instagram</span>
                        <span>Twitter</span>
                    </div>
                    <div className="app-download">
                        <p>Download Our App</p>
                        <div className="app-buttons">
                            <div className="store-btn">Google Play</div>
                            <div className="store-btn">App Store</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 AJIO CLONE | India's Favorite Fashion Destination</p>
            </div>
        </footer>
    );
};
