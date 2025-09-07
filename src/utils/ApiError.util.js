/**
 * Custom API Error Class
 *
 * Extends the native Error class to provide consistent error handling
 * across the application with additional properties for API responses.
 */

/**
 * Custom error class for API error responses
 *
 * @class ApiError
 * @extends {Error}
 */
class ApiError extends Error {
    /**
     * Create an API error
     *
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Error message
     * @param {Array} errors - Array of detailed error objects (optional)
     * @param {string} stack - Error stack trace (optional)
     */
    constructor(statusCode, message, errors = [], stack = "") {
        // Call parent Error constructor
        super(message);

        // Set custom properties
        this.statusCode = statusCode;
        this.data = null; // Can be used to send additional data
        this.success = false; // Always false for errors
        this.errors = errors; // Detailed error information (for validation errors)

        // Handle stack trace
        if (stack) {
            this.stack = stack;
        } else {
            // Capture stack trace excluding this constructor
            Error.captureStackTrace(this, this.constructor);
        }

        // Set error name for easier identification
        this.name = this.constructor.name;
    }

    /**
     * Convert error to JSON object
     *
     * @returns {Object} JSON representation of the error
     */
    toJSON() {
        return {
            name: this.name,
            statusCode: this.statusCode,
            message: this.message,
            success: this.success,
            errors: this.errors,
            stack: this.stack,
        };
    }
}

export { ApiError };
