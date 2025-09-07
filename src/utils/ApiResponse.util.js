/**
 * API Response Utilities
 *
 * Provides utility functions and classes for consistent API responses,
 * async error handling, and pagination across the application.
 */

// =====================================
// ASYNC ERROR HANDLER
// =====================================

/**
 * Wrapper function for async route handlers to catch errors automatically
 *
 * Eliminates the need for try-catch blocks in every async route handler.
 * Automatically passes any caught errors to the global error handler.
 *
 * @param {Function} fn - Async function to wrap
 * @returns {Function} Express middleware function
 *
 * @example
 * app.get('/users', asyncHandler(async (req, res) => {
 *   const users = await User.find();
 *   res.json(new ApiResponse(200, users, 'Users fetched successfully'));
 * }));
 */
export const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};

// =====================================
// SUCCESS RESPONSE CLASS
// =====================================

/**
 * Standardized success response class
 *
 * Provides consistent structure for all successful API responses.
 *
 * @class ApiResponse
 */
export class ApiResponse {
    /**
     * Create a success response
     *
     * @param {number} statusCode - HTTP status code (200, 201, etc.)
     * @param {*} data - Response data (can be any type)
     * @param {string} message - Success message
     */
    constructor(statusCode, data, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400; // Auto-determine success based on status code
        this.timestamp = new Date().toISOString(); // Add timestamp
    }

    /**
     * Convert response to JSON object
     *
     * @returns {Object} JSON representation of the response
     */
    toJSON() {
        return {
            statusCode: this.statusCode,
            success: this.success,
            message: this.message,
            data: this.data,
            timestamp: this.timestamp,
        };
    }
}

// =====================================
// PAGINATION UTILITIES
// =====================================

/**
 * Extract and validate pagination parameters from request
 *
 * @param {Object} req - Express request object
 * @param {number} defaultLimit - Default page size (optional)
 * @param {number} maxLimit - Maximum allowed page size (optional)
 * @returns {Object} Pagination options
 */
export const getPaginationOptions = (
    req,
    defaultLimit = 10,
    maxLimit = 100
) => {
    // Parse and validate page number
    const page = Math.max(1, parseInt(req.query.page) || 1);

    // Parse and validate limit
    let limit = parseInt(req.query.limit) || defaultLimit;
    limit = Math.min(limit, maxLimit); // Enforce maximum limit
    limit = Math.max(1, limit); // Ensure minimum of 1

    // Calculate skip value for database queries
    const skip = (page - 1) * limit;

    return {
        page,
        limit,
        skip,
    };
};

/**
 * Create paginated response with metadata
 *
 * @param {Array} data - Array of items for current page
 * @param {number} total - Total number of items
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @returns {Object} Paginated response object
 */
export const createPaginatedResponse = (data, total, page, limit) => {
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
        data,
        pagination: {
            currentPage: page,
            totalPages,
            totalItems: total,
            itemsPerPage: limit,
            hasNextPage,
            hasPrevPage,
            nextPage: hasNextPage ? page + 1 : null,
            prevPage: hasPrevPage ? page - 1 : null,
        },
    };
};
