import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookingAPI } from '../services/api';
import './UserDashboard.css';

const UserDashboard = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        try {
            const response = await bookingAPI.getUserBookings(user.id);
            setBookings(response.data);
        } catch (error) {
            console.error('Failed to load bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex-center" style={{ minHeight: '80vh' }}><div className="spinner"></div></div>;
    }

    return (
        <div className="user-dashboard">
            <div className="container">
                <div className="dashboard-header">
                    <h1>Welcome, {user?.firstName}!</h1>
                    <p>Manage your bookings and profile</p>
                </div>

                {/* Profile Section */}
                <div className="card profile-card">
                    <h2>👤 Profile Information</h2>
                    <div className="profile-grid">
                        <div className="profile-item">
                            <span className="label">Name:</span>
                            <span className="value">{user?.firstName} {user?.lastName}</span>
                        </div>
                        <div className="profile-item">
                            <span className="label">Email:</span>
                            <span className="value">{user?.email}</span>
                        </div>
                        <div className="profile-item">
                            <span className="label">Phone:</span>
                            <span className="value">{user?.phone}</span>
                        </div>
                        <div className="profile-item">
                            <span className="label">Role:</span>
                            <span className="value role-badge">{user?.role}</span>
                        </div>
                    </div>
                </div>

                {/* Bookings Section */}
                <div className="bookings-section">
                    <h2>🚗 My Bookings</h2>

                    {bookings.length === 0 ? (
                        <div className="card text-center" style={{ padding: '3rem' }}>
                            <p>No bookings yet. <a href="/cars">Browse cars</a> to make your first reservation!</p>
                        </div>
                    ) : (
                        <div className="bookings-grid">
                            {bookings.map(booking => (
                                <div key={booking.id} className="booking-card card">
                                    <div className="booking-header">
                                        <h3>{booking.car.brand} {booking.car.model}</h3>
                                        <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                                            {booking.status}
                                        </span>
                                    </div>

                                    <div className="booking-details">
                                        <div className="detail-item">
                                            <span className="icon">📅</span>
                                            <div>
                                                <div className="detail-label">Pick-up</div>
                                                <div className="detail-value">{booking.startDate}</div>
                                            </div>
                                        </div>

                                        <div className="detail-item">
                                            <span className="icon">📅</span>
                                            <div>
                                                <div className="detail-label">Return</div>
                                                <div className="detail-value">{booking.endDate}</div>
                                            </div>
                                        </div>

                                        <div className="detail-item">
                                            <span className="icon">💰</span>
                                            <div>
                                                <div className="detail-label">Total</div>
                                                <div className="detail-value">${booking.totalPrice}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
