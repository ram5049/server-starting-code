/**
 * CORS Configuration
 *
 * Cross-Origin Resource Sharing configuration for secure API access.
 * Allows specific origins, methods, and headers based on environment.
 */

import { ALLOWED_ORIGINS, NODE_ENV } from "./env.config.js";

/**
 * CORS options configuration
 *
 * @type {Object} Express CORS middleware options
 */
export const corsOptions = {
    /**
     * Handle origin validation
     *
     * @param {string} origin - Request origin
     * @param {Function} callback - CORS callback function
     */
    origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps, Postman, curl, etc.)
        if (!origin) {
            return callback(null, true);
        }

        // In development, allow all origins for easier testing
        if (NODE_ENV === "development") {
            return callback(null, true);
        }

        // Check if origin is in allowed list
        if (ALLOWED_ORIGINS.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS policy"));
        }
    },

    // Allowed HTTP methods
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

    // Allowed request headers
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Accept-Version",
        "X-Requested-With",
        "Accept",
        "Origin",
    ],

    // Headers exposed to the client
    exposedHeaders: ["X-Total-Count", "Content-Range"],

    // Enable credentials (cookies, authorization headers)
    credentials: true,

    // Handle preflight requests
    preflightContinue: false,

    // Cache preflight response for 10 minutes
    maxAge: 600,

    // Success status for preflight requests
    optionsSuccessStatus: 204,
};
