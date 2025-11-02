import express from 'express';
import { Booking } from '../models/Booking.js';
import { Trip } from '../models/Trip.js';
import { authenticate } from '../middleware/auth.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

// Create a booking (protected route)
router.post('/', authenticate, async (req, res) => {
  try {
    const { tripId, travelers, travelDate, contactInfo } = req.body;
    const userId = req.userId;

    // Verify trip exists
    const trip = await Trip.findById(new ObjectId(tripId));
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    if (!trip.available) {
      return res.status(400).json({ message: 'Trip is not available' });
    }

    const totalPrice = trip.price * travelers;

    const booking = {
      userId: new ObjectId(userId),
      tripId: new ObjectId(tripId),
      travelers,
      travelDate,
      contactInfo,
      totalPrice,
      tripDetails: {
        title: trip.title,
        destination: trip.destination,
        image: trip.image
      }
    };

    const bookingId = await Booking.create(booking);

    res.status(201).json({ 
      message: 'Booking confirmed!',
      bookingId,
      booking: { ...booking, _id: bookingId }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's bookings (protected route)
router.get('/my-bookings', authenticate, async (req, res) => {
  try {
    const bookings = await Booking.findByUserId(new ObjectId(req.userId));
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get booking by ID (protected route)
router.get('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user
    if (booking.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


