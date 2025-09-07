/**
 * Global Error Handling Middleware
 *
 * Centralizes error handling across the application with:
 * - Different error type detection and handling
 * - Environment-specific error responses
 * - Comprehensive logging for debugging
 */

import { ApiError } from "../utils/ApiError.util.js";
import { NODE_ENV } from "../configs/env.config.js";

/**
 * Global error handler middleware
 *
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;

    // =====================================
    // HANDLE SPECIFIC ERROR TYPES
    // =====================================

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation Error";
    }
    // Mongoose invalid ObjectId error
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID format";
    }
    // MongoDB duplicate key error
    else if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate field value entered";
    }
    // JWT invalid token error
    else if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid authentication token";
    }
    // JWT expired token error
    else if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Authentication token has expired";
    }
    // Mongoose connection error
    else if (err.name === "MongooseError") {
        statusCode = 500;
        message = "Database connection error";
    }

    // Set default values if not already set
    statusCode = statusCode || 500;
    message = message || "Internal Server Error";

    // =====================================
    // LOGGING
    // =====================================

    // Log errors for debugging (development or server errors)
    if (NODE_ENV === "development" || statusCode >= 500) {
        console.error(
            `[${new Date().toISOString()}] ${err.name || "Error"}:`,
            err.message
        );

        // Log stack trace in development
        if (NODE_ENV === "development" && err.stack) {
            console.error(err.stack);
        }
    }

    // =====================================
    // ERROR RESPONSE
    // =====================================

    const errorResponse = {
        success: false,
        message,
        ...(err.errors && { errors: err.errors }),

        // Include additional debug info in development
        ...(NODE_ENV === "development" && {
            stack: err.stack,
            errorType: err.name,
            originalMessage: err.message,
        }),
    };

    res.status(statusCode).json(errorResponse);
};
