/**
 * Application Entry Point
 *
 * This file initializes the Express application by:
 * 1. Connecting to MongoDB database
 * 2. Starting the HTTP server
 * 3. Handling startup errors gracefully
 */

import { app } from "./app.js";
import { connectDB } from "./configs/db.config.js";
import { PORT, NODE_ENV } from "./configs/env.config.js";

// Initialize database connection and start server
connectDB()
    .then(() => {
        // Start HTTP server
        app.listen(PORT, () => {
            console.log(
                `🚀 Server running at http://localhost:${PORT} in ${NODE_ENV} mode`
            );
        });

        // Handle server errors
        app.on("error", (error) => {
            console.error("❌ Server Error:", error);
            throw error;
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB connection failed:", err);
        process.exit(1); // Exit with failure code
    });
