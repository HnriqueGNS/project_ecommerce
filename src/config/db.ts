import mongoose from 'mongoose';
import config from './default';

async function connectDB(): Promise<void> {
  const db_uri = config.dbUri;

  try {
    await mongoose.connect(db_uri);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    throw error;
  }
}

export default connectDB;
