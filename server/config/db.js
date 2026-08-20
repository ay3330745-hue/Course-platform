import mongoose from "mongoose";

let isConnecting = false;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("❌ MONGO_URI is missing in environment variables!");
    throw new Error("MONGO_URI is missing in environment variables.");
  }

  // Reuse existing connection if already connected (0: disconnected, 1: connected, 2: connecting, 3: disconnecting)
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (mongoose.connection.readyState === 2 || isConnecting) {
    // If currently connecting, wait for connection
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (mongoose.connection.readyState === 1) return mongoose.connection;
  }

  try {
    isConnecting = true;
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      bufferCommands: false,
    });
    isConnecting = false;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    isConnecting = false;
    console.error(`MongoDB Connection Error: ${error.message}`);
    throw error;
  }
};

export default connectDB;