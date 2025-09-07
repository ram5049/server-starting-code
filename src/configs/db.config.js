/**
 * Database Configuration
 *
 * Handles MongoDB connection using Mongoose with proper error handling
 * and connection optimization for production environments.
 */

import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import { MONGO_URI, NODE_ENV } from "./env.config.js";

/**
 * Establishes connection to MongoDB database
 *
 * @returns {Promise<void>} Resolves when connection is successful
 * @throws {Error} When connection fails
 */
export const connectDB = async () => {
    try {
        // Configure mongoose options for production
        const options = {
            dbName: DB_NAME,
            maxPoolSize: 10, // Maximum number of connections
            serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
            socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
        };

        // Connect to MongoDB
        const connectionInstance = await mongoose.connect(MONGO_URI, options);

        console.log(
            `✅ MongoDB connected! Host: ${connectionInstance.connection.host}`
        );

        // Handle connection events in development
        if (NODE_ENV === "development") {
            mongoose.connection.on("connected", () => {
                console.log("📡 Mongoose connected to MongoDB");
            });

            mongoose.connection.on("error", (err) => {
                console.error("❌ Mongoose connection error:", err);
            });

            mongoose.connection.on("disconnected", () => {
                console.log("📴 Mongoose disconnected from MongoDB");
            });
        }
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);

        // Exit process with failure code
        process.exit(1);
    }
};
