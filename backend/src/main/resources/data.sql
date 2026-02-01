-- Car Rental Application Sample Data

-- Users (password: admin123)
-- Note: You'll need to generate a proper BCrypt hash for production
INSERT INTO users (email, password, first_name, last_name, phone, role, created_at)
VALUES 
('admin@carrental.com', '$2a$10$dXJ3SW6G7P50lGmMkkmWe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'Admin', 'User', '+1234567890', 'ADMIN', NOW()),
('john@example.com', '$2a$10$dXJ3SW6G7P50lGmMkkmWe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'John', 'Doe', '+1555123456', 'USER', NOW());

-- Sedans
INSERT INTO cars (brand, model, "year", category, transmission, fuel_type, seats, price_per_day, image_path, available, created_at)
VALUES
('Toyota', 'Camry', 2023, 'Sedan', 'Automatic', 'Petrol', 5, 45.00, NULL, true, NOW()),
('Honda', 'Accord', 2024, 'Sedan', 'Automatic', 'Petrol', 5, 50.00, NULL, true, NOW()),
('BMW', '3 Series', 2023, 'Sedan', 'Automatic', 'Petrol', 5, 85.00, NULL, true, NOW());

-- SUVs
INSERT INTO cars (brand, model, "year", category, transmission, fuel_type, seats, price_per_day, image_path, available, created_at)
VALUES
('Honda', 'CR-V', 2024, 'SUV', 'Automatic', 'Petrol', 7, 65.00, NULL, true, NOW()),
('Toyota', 'RAV4', 2023, 'SUV', 'Automatic', 'Hybrid', 5, 70.00, NULL, true, NOW()),
('Ford', 'Explorer', 2024, 'SUV', 'Automatic', 'Petrol', 7, 75.00, NULL, true, NOW());

-- Luxury
INSERT INTO cars (brand, model, "year", category, transmission, fuel_type, seats, price_per_day, image_path, available, created_at)
VALUES
('Mercedes', 'E-Class', 2024, 'Luxury', 'Automatic', 'Petrol', 5, 120.00, NULL, true, NOW()),
('BMW', '5 Series', 2023, 'Luxury', 'Automatic', 'Diesel', 5, 110.00, NULL, true, NOW()),
('Audi', 'A6', 2024, 'Luxury', 'Automatic', 'Petrol', 5, 115.00, NULL, true, NOW());

-- Electric
INSERT INTO cars (brand, model, "year", category, transmission, fuel_type, seats, price_per_day, image_path, available, created_at)
VALUES
('Tesla', 'Model 3', 2024, 'Electric', 'Automatic', 'Electric', 5, 85.00, NULL, true, NOW()),
('Tesla', 'Model Y', 2024, 'Electric', 'Automatic', 'Electric', 7, 95.00, NULL, true, NOW());

-- Sports
INSERT INTO cars (brand, model, "year", category, transmission, fuel_type, seats, price_per_day, image_path, available, created_at)
VALUES
('Porsche', '911', 2023, 'Sports', 'Automatic', 'Petrol', 2, 250.00, NULL, true, NOW()),
('Chevrolet', 'Corvette', 2024, 'Sports', 'Automatic', 'Petrol', 2, 200.00, NULL, true, NOW());

-- Sample bookings (assuming user_id 2 is John from above, and IDs 1 and 4 exist for cars)
INSERT INTO bookings (user_id, car_id, start_date, end_date, total_price, status, created_at)
VALUES
(2, 1, '2026-02-15', '2026-02-18', 135.00, 'CONFIRMED', NOW()),
(2, 4, '2026-03-01', '2026-03-05', 260.00, 'PENDING', NOW());
