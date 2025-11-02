import { getDB } from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const User = {
  collection: () => getDB().collection('users'),

  async create(userData) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = {
      ...userData,
      password: hashedPassword,
      createdAt: new Date()
    };
    const result = await this.collection().insertOne(user);
    return result.insertedId;
  },

  async findByEmail(email) {
    return await this.collection().findOne({ email });
  },

  async findById(id) {
    return await this.collection().findOne({ _id: id });
  },

  async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  },

  generateToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_SECRET || 'your_secret_key', {
      expiresIn: '7d'
    });
  }
};


