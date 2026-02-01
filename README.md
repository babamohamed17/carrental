# Car Rental Application - Setup Guide

## Demo Video

![Car Rental App Demo](media/demo.mp4)

## Prerequisites

Before running the application, ensure you have the following installed:
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm
- MySQL 8.0+ (Optional, uses H2 by default)

## Database Setup

1. **Start MySQL** and create a database (if using MySQL):
```sql
CREATE DATABASE car_rental_db;
```

2. **Update credentials** in `backend/src/main/resources/application.properties` (H2 is current default).

## Backend Setup

1. **Navigate to backend directory**:
```bash
cd backend
```

2. **Run the Spring Boot application**:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8081`

## Frontend Setup

1. **Navigate to frontend directory**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## Initial Data

The application is pre-configured with sample data loadiing from `data.sql`.

1. **Admin account**:
   - Email: `admin@carrental.com`
   - Password: `admin123`

## Project Structure

```
car-rental-app/
├── backend/              # Spring Boot application
├── frontend/             # React application
└── media/                # Demo and assets
```

## API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Cars
- `GET /api/cars`
- `GET /api/cars/available`
- `GET /api/cars/{id}`

### Admin
- `POST /api/admin/cars`
- `GET /api/admin/users`
- `GET /api/admin/statistics`
