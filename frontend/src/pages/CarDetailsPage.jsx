import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { carAPI, bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './CarDetailsPage.css';

const CarDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingForm, setBookingForm] = useState({
        startDate: '',
        endDate: ''
    });

    useEffect(() => {
        loadCarDetails();
    }, [id]);

    const loadCarDetails = async () => {
        try {
            const response = await carAPI.getById(id);
            setCar(response.data);
        } catch (error) {
            console.error('Failed to load car details:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateTotal = () => {
        if (!bookingForm.startDate || !bookingForm.endDate || !car) return 0;
        const start = new Date(bookingForm.startDate);
        const end = new Date(bookingForm.endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        return days > 0 ? days * car.pricePerDay : 0;
    };

    const handleBooking = async (e) => {
        e.preventDefault();

        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            await bookingAPI.create(user.id, {
                carId: car.id,
                startDate: bookingForm.startDate,
                endDate: bookingForm.endDate
            });
            alert('Booking created successfully!');
            navigate('/dashboard');
        } catch (error) {
            alert('Failed to create booking. Please try again.');
        }
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    if (!car) {
        return <div className="container mt-4"><h2>Car not found</h2></div>;
    }

    const total = calculateTotal();

    return (
        <div className="car-details-page">
            <div className="container">
                <div className="details-grid">
                    {/* Car Image and Info */}
                    <div className="car-section">
                        <div className="car-image-large">🚗</div>

                        <div className="car-info card">
                            <h1>{car.brand} {car.model}</h1>
                            <p className="car-year">{car.year}</p>

                            <div className="specs-grid">
                                <div className="spec-item">
                                    <div className="spec-icon">⚙️</div>
                                    <div>
                                        <div className="spec-label">Transmission</div>
                                        <div className="spec-value">{car.transmission}</div>
                                    </div>
                                </div>

                                <div className="spec-item">
                                    <div className="spec-icon">⛽</div>
                                    <div>
                                        <div className="spec-label">Fuel Type</div>
                                        <div className="spec-value">{car.fuelType}</div>
                                    </div>
                                </div>

                                <div className="spec-item">
                                    <div className="spec-icon">👥</div>
                                    <div>
                                        <div className="spec-label">Seats</div>
                                        <div className="spec-value">{car.seats}</div>
                                    </div>
                                </div>

                                <div className="spec-item">
                                    <div className="spec-icon">🏷️</div>
                                    <div>
                                        <div className="spec-label">Category</div>
                                        <div className="spec-value">{car.category}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="price-section">
                                <span className="price-label">Price per day:</span>
                                <span className="price-value">${car.pricePerDay}</span>
                            </div>

                            <div className={`availability ${car.available ? 'available' : 'unavailable'}`}>
                                {car.available ? '✅ Available' : '❌ Not Available'}
                            </div>
                        </div>
                    </div>

                    {/* Booking Form */}
                    <div className="booking-section">
                        <div className="card booking-card">
                            <h2>Book This Car</h2>

                            <form onSubmit={handleBooking}>
                                <div className="form-group">
                                    <label className="form-label">📅 Pick-up Date</label>
                                    <input
                                        type="date"
                                        className="form-input"
                                        value={bookingForm.startDate}
                                        onChange={(e) => setBookingForm({ ...bookingForm, startDate: e.target.value })}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">📅 Return Date</label>
                                    <input
                                        type="date"
                                        className="form-input"
                                        value={bookingForm.endDate}
                                        onChange={(e) => setBookingForm({ ...bookingForm, endDate: e.target.value })}
                                        required
                                        min={bookingForm.startDate || new Date().toISOString().split('T')[0]}
                                    />
                                </div>

                                {total > 0 && (
                                    <div className="total-section">
                                        <div className="total-label">Total Cost:</div>
                                        <div className="total-value">${total}</div>
                                    </div>
                                )}

                                <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%' }} disabled={!car.available}>
                                    {car.available ? 'Reserve Now' : 'Not Available'}
                                </button>
                            </form>

                            {!isAuthenticated && (
                                <p className="auth-notice">
                                    Please <a href="/login">login</a> to make a booking
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarDetailsPage;
