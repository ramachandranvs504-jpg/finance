import mongoose from "mongoose";
import config from "./index";

/**
 * Connect to MongoDB database
 */
export async function connectDB() {
  try {
    await mongoose.connect(config.mongodbUri);
    console.log("✓ MongoDB connected successfully");
  } catch (error) {
    console.error("✗ MongoDB connection failed:", error);
    process.exit(1);
  }
}

/**
 * Disconnect from MongoDB database
 */
export async function disconnectDB() {
  try {
    await mongoose.disconnect();
    console.log("✓ MongoDB disconnected");
  } catch (error) {
    console.error("✗ MongoDB disconnection failed:", error);
  }
}

export default mongoose;
