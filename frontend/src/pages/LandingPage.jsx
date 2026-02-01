import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();
    const [searchForm, setSearchForm] = useState({
        location: '',
        startDate: '',
        endDate: '',
        carType: ''
    });

    const handleSearch = (e) => {
        e.preventDefault();
        navigate('/cars', { state: { filters: searchForm } });
    };

    const featuredCars = [
        { id: 1, name: 'Toyota Camry', price: 45, image: '🚗', category: 'Sedan' },
        { id: 2, name: 'Honda CR-V', price: 65, image: '🚙', category: 'SUV' },
        { id: 3, name: 'Tesla Model 3', price: 85, image: '⚡', category: 'Electric' },
    ];

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1 className="hero-title">Find Your Perfect Ride</h1>
                    <p className="hero-subtitle">Rent premium cars at unbeatable prices. Your journey starts here.</p>

                    <form className="search-form" onSubmit={handleSearch}>
                        <div className="search-grid">
                            <div className="form-group">
                                <label className="form-label">📍 Location</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="City or Airport"
                                    value={searchForm.location}
                                    onChange={(e) => setSearchForm({ ...searchForm, location: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">📅 Pick-up Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={searchForm.startDate}
                                    onChange={(e) => setSearchForm({ ...searchForm, startDate: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">📅 Return Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={searchForm.endDate}
                                    onChange={(e) => setSearchForm({ ...searchForm, endDate: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">🚗 Car Type</label>
                                <select
                                    className="form-select"
                                    value={searchForm.carType}
                                    onChange={(e) => setSearchForm({ ...searchForm, carType: e.target.value })}
                                >
                                    <option value="">All Types</option>
                                    <option value="Sedan">Sedan</option>
                                    <option value="SUV">SUV</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Electric">Electric</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-lg btn-accent search-btn">
                            Search Cars →
                        </button>
                    </form>
                </div>
            </section>

            {/* Featured Cars Section */}
            <section className="featured-section">
                <div className="container">
                    <h2 className="section-title">Featured Vehicles</h2>
                    <p className="section-subtitle">Discover our most popular rental cars</p>

                    <div className="grid grid-3">
                        {featuredCars.map(car => (
                            <div key={car.id} className="car-card card">
                                <div className="car-image">{car.image}</div>
                                <h3>{car.name}</h3>
                                <p className="car-category">{car.category}</p>
                                <div className="car-price">
                                    <span className="price-amount">${car.price}</span>
                                    <span className="price-period">/day</span>
                                </div>
                                <Link to="/cars" className="btn btn-primary btn-block">View Details</Link>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-4">
                        <Link to="/cars" className="btn btn-lg btn-secondary">Browse All Cars</Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Why Choose Us?</h2>

                    <div className="grid grid-3">
                        <div className="feature-card card">
                            <div className="feature-icon">💰</div>
                            <h3>Best Prices</h3>
                            <p>Competitive rates with no hidden fees. Get the best value for your money.</p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">✅</div>
                            <h3>Quality Vehicles</h3>
                            <p>Well-maintained, modern cars from top brands. Your safety is our priority.</p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">⚡</div>
                            <h3>Easy Booking</h3>
                            <p>Simple online reservations. Book in minutes and hit the road quickly.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container text-center">
                    <h2>Ready to Get Started?</h2>
                    <p>Join thousands of satisfied customers. Book your car today!</p>
                    <Link to="/register" className="btn btn-lg btn-accent">Create Account</Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
