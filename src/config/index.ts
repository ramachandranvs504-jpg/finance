import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017/finance_dashboard",
  jwtSecret: process.env.JWT_SECRET || "your_secret_key_change_this_in_production",
  jwtExpiry: process.env.JWT_EXPIRY || "7d",
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "15000"),
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100"),
  logLevel: process.env.LOG_LEVEL || "debug",
};

export default config;
