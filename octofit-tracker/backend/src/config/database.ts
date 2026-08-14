import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit';

let connectionPromise: Promise<typeof mongoose> | null = null;

export const connectDB = async (): Promise<void> => {
  if (connectionPromise) {
    await connectionPromise;
    return;
  }

  connectionPromise = mongoose.connect(connectionString);

  try {
    await connectionPromise;
    console.log(`✓ Connected to MongoDB at ${connectionString}`);
  } catch (error) {
    console.error(`✗ MongoDB connection failed: ${error}`);
    process.exit(1);
  }
};

const db = mongoose.connection;

db.on('error', console.error.bind(console, '✗ MongoDB connection error:'));
db.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected');
});
db.on('reconnected', () => {
  console.log('✓ MongoDB reconnected');
});

export default db;
