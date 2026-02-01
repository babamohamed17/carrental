import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>🚗 CarRental</h3>
                        <p>Your trusted partner for car rentals. Quality vehicles, competitive prices.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/cars">Browse Cars</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul>
                            <li>📞 +1 (555) 123-4567</li>
                            <li>📧 info@carrental.com</li>
                            <li>📍 123 Main St, City, State</li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Hours</h4>
                        <ul>
                            <li>Mon-Fri: 8AM - 8PM</li>
                            <li>Sat-Sun: 9AM - 6PM</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 CarRental. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
