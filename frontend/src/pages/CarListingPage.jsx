import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { carAPI } from '../services/api';
import './CarListingPage.css';

const CarListingPage = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        brand: '',
        minPrice: '',
        maxPrice: '',
        available: true
    });

    useEffect(() => {
        loadCars();
    }, []);

    const loadCars = async () => {
        try {
            setLoading(true);
            const response = await carAPI.getAvailable();
            setCars(response.data);
        } catch (error) {
            console.error('Failed to load cars:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = async () => {
        try {
            setLoading(true);
            const response = await carAPI.filter(filters);
            setCars(response.data);
        } catch (error) {
            console.error('Failed to filter cars:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFilters({
            category: '',
            brand: '',
            minPrice: '',
            maxPrice: '',
            available: true
        });
        loadCars();
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="car-listing-page">
            <div className="container">
                <div className="page-header">
                    <h1>Available Cars</h1>
                    <p>Browse our collection of premium rental vehicles</p>
                </div>

                {/* Filters */}
                <div className="filters-section card">
                    <h3>Filter Cars</h3>
                    <div className="filters-grid">
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                className="form-select"
                                value={filters.category}
                                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                            >
                                <option value="">All Categories</option>
                                <option value="Sedan">Sedan</option>
                                <option value="SUV">SUV</option>
                                <option value="Sports">Sports</option>
                                <option value="Electric">Electric</option>
                                <option value="Luxury">Luxury</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Brand</label>
                            <select
                                className="form-select"
                                value={filters.brand}
                                onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
                            >
                                <option value="">All Brands</option>
                                <option value="Toyota">Toyota</option>
                                <option value="Honda">Honda</option>
                                <option value="BMW">BMW</option>
                                <option value="Mercedes">Mercedes</option>
                                <option value="Tesla">Tesla</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Min Price ($/day)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={filters.minPrice}
                                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Max Price ($/day)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="1000"
                                value={filters.maxPrice}
                                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="filter-actions">
                        <button onClick={handleFilter} className="btn btn-primary">Apply Filters</button>
                        <button onClick={handleReset} className="btn btn-secondary">Reset</button>
                    </div>
                </div>

                {/* Car Grid */}
                <div className="cars-grid">
                    {cars.length === 0 ? (
                        <div className="no-cars">
                            <p>No cars found matching your criteria.</p>
                        </div>
                    ) : (
                        cars.map(car => (
                            <div key={car.id} className="car-item card">
                                <div className="car-image-placeholder">
                                    🚗
                                </div>
                                <div className="car-details">
                                    <h3>{car.brand} {car.model}</h3>
                                    <p className="car-year">{car.year}</p>
                                    <div className="car-specs">
                                        <span>⚙️ {car.transmission}</span>
                                        <span>⛽ {car.fuelType}</span>
                                        <span>👥 {car.seats} seats</span>
                                    </div>
                                    <div className="car-footer">
                                        <div className="car-price">
                                            <span className="price">${car.pricePerDay}</span>
                                            <span className="period">/day</span>
                                        </div>
                                        <Link to={`/cars/${car.id}`} className="btn btn-accent">View Details</Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default CarListingPage;
