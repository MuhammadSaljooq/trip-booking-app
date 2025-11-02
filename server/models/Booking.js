import { getDB } from '../config/db.js';
import { ObjectId } from 'mongodb';

export const Booking = {
  collection: () => getDB().collection('bookings'),

  async create(bookingData) {
    const result = await this.collection().insertOne({
      ...bookingData,
      createdAt: new Date(),
      status: 'confirmed'
    });
    return result.insertedId;
  },

  async findByUserId(userId) {
    return await this.collection().find({ userId }).toArray();
  },

  async findById(id) {
    return await this.collection().findOne({ _id: new ObjectId(id) });
  },

  async updateStatus(id, status) {
    await this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } }
    );
  }
};


