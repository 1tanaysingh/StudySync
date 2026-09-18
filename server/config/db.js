import mongoose from 'mongoose';
export const connectDB = async () => {
  try { await mongoose.connect(process.env.MONGODB_URI); console.info('MongoDB connected'); }
  catch (error) { console.error('Database connection failed'); process.exit(1); }
};
