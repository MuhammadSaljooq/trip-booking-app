import express from 'express';
import { ObjectId } from 'mongodb';
import { Trip } from '../models/Trip.js';

const router = express.Router();

// Get all trips
router.get('/', async (req, res) => {
  try {
    const { search, destination } = req.query;
    let trips;

    if (search) {
      trips = await Trip.search(search);
    } else if (destination) {
      trips = await Trip.findAll({ destination: new RegExp(destination, 'i') });
    } else {
      trips = await Trip.findAll();
    }

    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get trip by ID
router.get('/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid trip ID' });
    }
    
    const trip = await Trip.findById(req.params.id);
    
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

