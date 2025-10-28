import mongoose from "mongoose";

let cached = global.mongoose

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null }
}

async function connectDB() {
  if (cached.conn) {
    console.log('Using cached database connection');
    return cached.conn
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false
    }

    console.log('Connecting to MongoDB with URI:', process.env.MONGODB_URI?.replace(/:\/\/[^:]+:[^@]+@/, '://***:***@'));
    
    cached.promise = mongoose.connect(process.env.MONGODB_URI, opts)
      .then(mongoose => { 
        console.log('✅ MongoDB connected successfully');
        return mongoose;
      })
      .catch(error => {
        console.error('❌ MongoDB connection error:', error.message);
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    console.error('❌ Failed to establish database connection:', error.message);
    cached.promise = null; // Reset promise so it can be retried
    throw error;
  }
}

export default connectDB;
