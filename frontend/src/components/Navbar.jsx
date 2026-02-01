import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <span className="brand-icon">🚗</span>
                        <span className="brand-text">CarRental</span>
                    </Link>

                    <div className="navbar-links">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/cars" className="nav-link">Cars</Link>

                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                                {isAdmin && <Link to="/admin" className="nav-link">Admin</Link>}
                                <div className="user-menu">
                                    <span className="user-name">{user?.firstName}</span>
                                    <button onClick={logout} className="btn btn-sm btn-secondary">Logout</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-sm btn-primary">Login</Link>
                                <Link to="/register" className="btn btn-sm btn-accent">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
