import mongoose from 'mongoose';
import { logger } from '../middleware/logger';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL || '', {
      // useNewUrlParser and useUnifiedTopology are default in mongoose >=6
    });
    logger.info('MongoDB connected');
  } catch (err) {
    logger.error('MongoDB connection error:', err);
    process.exit(1);
  }
};
