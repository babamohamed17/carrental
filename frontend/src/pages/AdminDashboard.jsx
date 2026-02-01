import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState(null);
    const [cars, setCars] = useState([]);
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [carForm, setCarForm] = useState({
        brand: '', model: '', year: '', category: '', transmission: '',
        fuelType: '', seats: '', pricePerDay: '', available: true
    });

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'overview') {
                const response = await adminAPI.getStatistics();
                setStats(response.data);
            } else if (activeTab === 'cars') {
                const response = await adminAPI.getStatistics();
                setStats(response.data);
            } else if (activeTab === 'users') {
                const response = await adminAPI.getAllUsers();
                setUsers(response.data);
            } else if (activeTab === 'bookings') {
                const response = await adminAPI.getAllBookings();
                setBookings(response.data);
            }
        } catch (error) {
            console.error('Failed to load data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCar = async (e) => {
        e.preventDefault();
        try {
            await adminAPI.createCar(carForm);
            alert('Car created successfully!');
            setCarForm({
                brand: '', model: '', year: '', category: '', transmission: '',
                fuelType: '', seats: '', pricePerDay: '', available: true
            });
            loadData();
        } catch (error) {
            alert('Failed to create car');
        }
    };

    const handleDeleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await adminAPI.deleteUser(id);
                alert('User deleted successfully');
                loadData();
            } catch (error) {
                alert('Failed to delete user');
            }
        }
    };

    const handleUpdateBookingStatus = async (id, status) => {
        try {
            await adminAPI.updateBookingStatus(id, status);
            alert('Booking status updated');
            loadData();
        } catch (error) {
            alert('Failed to update booking');
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="container">
                <h1>⚙️ Admin Dashboard</h1>

                <div className="tabs">
                    <button className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}>Overview</button>
                    <button className={`tab ${activeTab === 'cars' ? 'active' : ''}`}
                        onClick={() => setActiveTab('cars')}>Manage Cars</button>
                    <button className={`tab ${activeTab === 'users' ? 'active' : ''}`}
                        onClick={() => setActiveTab('users')}>Manage Users</button>
                    <button className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('bookings')}>Manage Bookings</button>
                </div>

                {loading ? (
                    <div className="flex-center" style={{ minHeight: '400px' }}>
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <>
                        {activeTab === 'overview' && stats && (
                            <div className="stats-grid">
                                <div className="stat-card card">
                                    <div className="stat-icon">🚗</div>
                                    <div className="stat-value">{stats.totalCars}</div>
                                    <div className="stat-label">Total Cars</div>
                                </div>
                                <div className="stat-card card">
                                    <div className="stat-icon">✅</div>
                                    <div className="stat-value">{stats.availableCars}</div>
                                    <div className="stat-label">Available Cars</div>
                                </div>
                                <div className="stat-card card">
                                    <div className="stat-icon">👥</div>
                                    <div className="stat-value">{stats.totalUsers}</div>
                                    <div className="stat-label">Total Users</div>
                                </div>
                                <div className="stat-card card">
                                    <div className="stat-icon">📋</div>
                                    <div className="stat-value">{stats.totalBookings}</div>
                                    <div className="stat-label">Total Bookings</div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'cars' && (
                            <div className="admin-section">
                                <div className="card">
                                    <h2>Add New Car</h2>
                                    <form onSubmit={handleCreateCar} className="admin-form">
                                        <div className="form-grid-3">
                                            <input type="text" className="form-input" placeholder="Brand"
                                                value={carForm.brand} onChange={(e) => setCarForm({ ...carForm, brand: e.target.value })} required />
                                            <input type="text" className="form-input" placeholder="Model"
                                                value={carForm.model} onChange={(e) => setCarForm({ ...carForm, model: e.target.value })} required />
                                            <input type="number" className="form-input" placeholder="Year"
                                                value={carForm.year} onChange={(e) => setCarForm({ ...carForm, year: e.target.value })} required />
                                            <select className="form-select" value={carForm.category}
                                                onChange={(e) => setCarForm({ ...carForm, category: e.target.value })} required>
                                                <option value="">Category</option>
                                                <option>Sedan</option><option>SUV</option><option>Sports</option><option>Electric</option>
                                            </select>
                                            <select className="form-select" value={carForm.transmission}
                                                onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value })} required>
                                                <option value="">Transmission</option>
                                                <option>Automatic</option><option>Manual</option>
                                            </select>
                                            <select className="form-select" value={carForm.fuelType}
                                                onChange={(e) => setCarForm({ ...carForm, fuelType: e.target.value })} required>
                                                <option value="">Fuel Type</option>
                                                <option>Petrol</option><option>Diesel</option><option>Electric</option><option>Hybrid</option>
                                            </select>
                                            <input type="number" className="form-input" placeholder="Seats"
                                                value={carForm.seats} onChange={(e) => setCarForm({ ...carForm, seats: e.target.value })} required />
                                            <input type="number" className="form-input" placeholder="Price/Day"
                                                value={carForm.pricePerDay} onChange={(e) => setCarForm({ ...carForm, pricePerDay: e.target.value })} required />
                                        </div>
                                        <button type="submit" className="btn btn-primary">Add Car</button>
                                    </form>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="admin-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map(user => (
                                            <tr key={user.id}>
                                                <td>{user.id}</td>
                                                <td>{user.firstName} {user.lastName}</td>
                                                <td>{user.email}</td>
                                                <td>{user.phone}</td>
                                                <td><span className="role-badge">{user.role}</span></td>
                                                <td>
                                                    <button className="btn btn-sm btn-secondary" onClick={() => handleDeleteUser(user.id)}>Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'bookings' && (
                            <div className="admin-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th><th>User</th><th>Car</th><th>Dates</th><th>Total</th><th>Status</th><th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(booking => (
                                            <tr key={booking.id}>
                                                <td>{booking.id}</td>
                                                <td>{booking.user.firstName} {booking.user.lastName}</td>
                                                <td>{booking.car.brand} {booking.car.model}</td>
                                                <td>{booking.startDate} - {booking.endDate}</td>
                                                <td>${booking.totalPrice}</td>
                                                <td><span className={`status-badge status-${booking.status.toLowerCase()}`}>{booking.status}</span></td>
                                                <td>
                                                    <select className="form-select" value={booking.status}
                                                        onChange={(e) => handleUpdateBookingStatus(booking.id, e.target.value)}>
                                                        <option>PENDING</option><option>CONFIRMED</option>
                                                        <option>CANCELLED</option><option>COMPLETED</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
