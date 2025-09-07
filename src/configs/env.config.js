/**
 * Environment Configuration
 *
 * Loads and validates environment variables with sensible defaults.
 * All configuration values are centralized here for easy management.
 */

import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// =====================================
// SERVER CONFIGURATION
// =====================================

export const PORT = process.env.PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV || "development";

// =====================================
// DATABASE CONFIGURATION
// =====================================

export const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";

// =====================================
// SECURITY CONFIGURATION
// =====================================

export const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

// =====================================
// RATE LIMITING CONFIGURATION
// =====================================

export const RATE_LIMIT_WINDOW_MS =
    parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX_REQUESTS =
    parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100;

// =====================================
// CORS CONFIGURATION
// =====================================

export const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",").map((origin) => origin.trim())
    : [`http://localhost:${PORT}`];

// =====================================
// LEGACY EXPORT (for backward compatibility)
// =====================================

export const ENV = {
    PORT,
    NODE_ENV,
    MONGO_URI,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    RATE_LIMIT_WINDOW_MS,
    RATE_LIMIT_MAX_REQUESTS,
    ALLOWED_ORIGINS,
};
