import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tripbooking';
const DB_NAME = process.env.DB_NAME || 'tripbooking';
let client;
let db;

export const connectDB = async () => {
  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db(DB_NAME);
    console.log('MongoDB connected successfully');
    console.log(`Connected to database: ${DB_NAME}`);
    
    // Initialize collections with sample data if needed
    await initializeSampleData();
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export const getDB = () => db;

const initializeSampleData = async () => {
  const tripsCollection = db.collection('trips');
  const count = await tripsCollection.countDocuments();
  
  if (count === 0) {
    const sampleTrips = [
      {
        title: 'Paris Weekend Getaway',
        description: 'Explore the City of Light with this amazing weekend package. Visit the Eiffel Tower, Louvre Museum, and enjoy delicious French cuisine.',
        destination: 'Paris, France',
        duration: 3,
        price: 899,
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
        startDate: '2024-02-15',
        endDate: '2024-02-17',
        available: true,
        maxTravelers: 20,
        includes: ['Hotel accommodation', 'Breakfast', 'City tour', 'Airport transfers']
      },
      {
        title: 'Tokyo Adventure',
        description: 'Experience the perfect blend of tradition and modernity in Tokyo. Visit temples, enjoy sushi, and explore vibrant neighborhoods.',
        destination: 'Tokyo, Japan',
        duration: 7,
        price: 1899,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
        startDate: '2024-03-01',
        endDate: '2024-03-07',
        available: true,
        maxTravelers: 15,
        includes: ['4-star hotel', 'Daily breakfast', 'JR Pass', 'Guided tours']
      },
      {
        title: 'Santorini Sunset Escape',
        description: 'Relax in luxury on the stunning Greek island of Santorini. Enjoy breathtaking sunsets, white-washed buildings, and crystal-clear waters.',
        destination: 'Santorini, Greece',
        duration: 5,
        price: 1299,
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
        startDate: '2024-04-10',
        endDate: '2024-04-14',
        available: true,
        maxTravelers: 12,
        includes: ['Boutique hotel', 'Breakfast & dinner', 'Boat tour', 'Wine tasting']
      },
      {
        title: 'New York City Experience',
        description: 'The city that never sleeps! See Broadway shows, visit museums, and enjoy world-class dining.',
        destination: 'New York, USA',
        duration: 4,
        price: 1099,
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
        startDate: '2024-05-01',
        endDate: '2024-05-04',
        available: true,
        maxTravelers: 25,
        includes: ['Hotel in Manhattan', 'Breakfast', 'Hop-on hop-off bus', 'Broadway show ticket']
      },
      {
        title: 'Bali Tropical Paradise',
        description: 'Immerse yourself in Balinese culture, beautiful beaches, and luxurious resorts.',
        destination: 'Bali, Indonesia',
        duration: 8,
        price: 1499,
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
        startDate: '2024-06-15',
        endDate: '2024-06-22',
        available: true,
        maxTravelers: 18,
        includes: ['Resort accommodation', 'All meals', 'Spa sessions', 'Temple tours']
      },
      {
        title: 'Dubai Luxury Journey',
        description: 'Experience opulence in Dubai with luxury hotels, desert safaris, and world-class shopping.',
        destination: 'Dubai, UAE',
        duration: 5,
        price: 1699,
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
        startDate: '2024-07-10',
        endDate: '2024-07-14',
        available: true,
        maxTravelers: 20,
        includes: ['5-star hotel', 'Breakfast & dinner', 'Desert safari', 'Burj Khalifa visit']
      }
    ];
    
    await tripsCollection.insertMany(sampleTrips);
    console.log('Sample trips data initialized');
  }
};

