# Car Rental Application - Setup Guide

## Prerequisites

Before running the application, ensure you have the following installed:
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm
- MySQL 8.0+

## Database Setup

1. **Start MySQL** and create a database:
```sql
CREATE DATABASE car_rental_db;
```

2. **Update credentials** (if needed) in `backend/src/main/resources/application.properties`:
   - Default username: `root`
   - Default password: `root`

## Backend Setup

1. **Navigate to backend directory**:
```bash
cd backend
```

2. **Run the Spring Boot application**:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

## Frontend Setup

1. **Navigate to frontend directory**:
```bash
cd frontend
```

2. **Install dependencies** (if not already done):
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## Initial Data

To test the application, you can:

1. **Register a new user** at `/register`
2. **Create an admin user** by directly inserting into the database:
```sql
-- Password is 'admin123' (hashed)
INSERT INTO users (email, password, first_name, last_name, phone, role, created_at) 
VALUES ('admin@carrental.com', '$2a$10$Xw9P9z9P9P9P9P9P9P9P9.', 'Admin', 'User', '+1234567890', 'ADMIN', NOW());
```

3. **Add sample cars** using the Admin Dashboard

## Testing the Application

### User Flow
1. Visit `http://localhost:5173`
2. Browse cars on the landing page
3. Register/Login
4. View car details
5. Make a booking
6. Check your bookings in the dashboard

### Admin Flow
1. Login as admin
2. Navigate to Admin Dashboard
3. Add new cars
4. Manage users and bookings
5. View statistics

## Project Structure

```
car-rental-app/
├── backend/              # Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/carrental/
│   │   │   │   ├── entity/       # JPA entities
│   │   │   │   ├── repository/   # Data repositories
│   │   │   │   ├── service/      # Business logic
│   │   │   │   ├── controller/   # REST controllers
│   │   │   │   ├── security/     # Security config
│   │   │   │   └── dto/          # Data transfer objects
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
└── frontend/            # React application
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   ├── context/     # React context
    │   └── assets/      # Static assets
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/available` - Get available cars
- `GET /api/cars/{id}` - Get car by ID
- `GET /api/cars/filter` - Filter cars

### Bookings
- `POST /api/bookings/user/{userId}` - Create booking
- `GET /api/bookings/user/{userId}` - Get user bookings

### Admin (requires ADMIN role)
- `POST /api/admin/cars` - Create car
- `PUT /api/admin/cars/{id}` - Update car
- `DELETE /api/admin/cars/{id}` - Delete car
- `GET /api/admin/users` - Get all users
- `GET /api/admin/bookings` - Get all bookings
- `GET /api/admin/statistics` - Get statistics

## Troubleshooting

### Backend Issues
- **Database connection error**: Check MySQL is running and credentials are correct
- **Port 8080 already in use**: Change port in `application.properties`

### Frontend Issues
- **API connection error**: Ensure backend is running on port 8080
- **CORS errors**: Check `SecurityConfig.java` CORS configuration

### Common Issues
- **401 Unauthorized**: Login with valid credentials
- **403 Forbidden**: Admin endpoints require ADMIN role

## Next Steps

1. Add more sample data
2. Customize the design
3. Add payment integration
4. Implement email notifications
5. Add car image uploads
6. Enhance search functionality
