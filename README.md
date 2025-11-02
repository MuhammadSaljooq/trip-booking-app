# Trip Booking App

A modern, full-stack trip booking application built with React, Express, and MongoDB.

## Features

- 🏖️ Browse and search trips
- 🔐 User authentication (register/login)
- 📅 Book trips with traveler count and dates
- 📋 View and manage your bookings
- 🎨 Beautiful, modern UI
- 📱 Responsive design

## Tech Stack

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Create a `.env` file in the root directory (or use the example provided)
   - Update `MONGODB_URI` with your MongoDB connection string
   - Update `JWT_SECRET` with a secure random string

3. Start MongoDB:
   - If using local MongoDB, make sure it's running on `localhost:27017`
   - Or update the `MONGODB_URI` in `.env` to point to your MongoDB Atlas cluster

4. Run the application:
```bash
npm run dev
```

This will start both the frontend (port 3000) and backend (port 5000) concurrently.

### Manual Start (Alternative)

If you prefer to run them separately:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Browse available trips or search for destinations
3. Register a new account or login
4. Click on any trip to view details
5. Book your trip by selecting the number of travelers and travel date
6. View your bookings in the "My Bookings" section

## Project Structure

```
ubermark1/
├── server/              # Backend code
│   ├── config/         # Database configuration
│   ├── models/         # Data models
│   ├── routes/         # API routes
│   ├── middleware/     # Auth middleware
│   └── index.js        # Server entry point
├── src/                # Frontend code
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── context/        # React context (Auth)
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
└── package.json        # Dependencies
```

## API Endpoints

### Trips
- `GET /api/trips` - Get all trips
- `GET /api/trips?search=query` - Search trips
- `GET /api/trips/:id` - Get trip by ID

### Bookings (Protected)
- `POST /api/bookings` - Create a booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking by ID

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

## Sample Data

The application automatically initializes with sample trip data when the database is empty, including trips to:
- Paris, France
- Tokyo, Japan
- Santorini, Greece
- New York, USA
- Bali, Indonesia
- Dubai, UAE

## Notes

- Make sure MongoDB is running before starting the server
- The app uses JWT tokens for authentication
- Passwords are hashed using bcrypt
- Default MongoDB connection: `mongodb://localhost:27017/tripbooking`

## Future Enhancements

- Payment integration
- Email confirmations
- Trip reviews and ratings
- Admin dashboard
- Image upload functionality
- Advanced filtering options


