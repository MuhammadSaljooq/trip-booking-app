import { getDB } from '../config/db.js';
import { ObjectId } from 'mongodb';

export const Trip = {
  collection: () => getDB().collection('trips'),

  async findAll(query = {}) {
    return await this.collection().find(query).toArray();
  },

  async findById(id) {
    return await this.collection().findOne({ _id: new ObjectId(id) });
  },

  async create(tripData) {
    const result = await this.collection().insertOne(tripData);
    return result.insertedId;
  },

  async update(id, updates) {
    await this.collection().updateOne(
      { _id: id },
      { $set: updates }
    );
  },

  async delete(id) {
    await this.collection().deleteOne({ _id: id });
  },

  async search(searchTerm) {
    const regex = new RegExp(searchTerm, 'i');
    return await this.collection().find({
      $or: [
        { destination: regex },
        { title: regex },
        { description: regex }
      ]
    }).toArray();
  }
};

