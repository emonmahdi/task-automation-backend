import mongoose from "mongoose";
import dotenv from "dotenv"; 
import { logger } from "../utils/logger";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/task-automation";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info("MongoDB connected");
  } catch (err) {
    logger.error("MongoDB connection error", err);
    process.exit(1);
  }
};
