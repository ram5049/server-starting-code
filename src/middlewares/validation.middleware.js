/**
 * Request Validation Middleware
 *
 * Provides middleware for handling express-validator validation results.
 * Formats validation errors consistently across the application.
 */

import { validationResult } from "express-validator";
import { ApiError } from "../utils/ApiError.util.js";

/**
 * Middleware to handle validation errors from express-validator
 *
 * Extracts validation errors and throws a standardized ApiError
 * if any validation failures are found.
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 * @throws {ApiError} When validation errors are found
 */
export const handleValidationErrors = (req, res, next) => {
    // Get validation results from express-validator
    const errors = validationResult(req);

    // Check if there are validation errors
    if (!errors.isEmpty()) {
        // Format error messages for consistent response structure
        const errorMessages = errors.array().map((error) => ({
            field: error.path || error.param, // Field name that failed validation
            message: error.msg, // Validation error message
            value: error.value, // Value that failed validation
            location: error.location, // Location of error (body, query, params, etc.)
        }));

        // Throw standardized validation error
        throw new ApiError(400, "Validation failed", errorMessages);
    }

    // If no validation errors, continue to next middleware
    next();
};
