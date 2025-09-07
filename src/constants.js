/**
 * Application Constants
 *
 * Centralized location for all application-wide constants
 * including status codes, user roles, and configuration values.
 */

// =====================================
// DATABASE CONFIGURATION
// =====================================

export const DB_NAME = "production_db";

// =====================================
// HTTP STATUS CODES
// =====================================

export const HTTP_STATUS = {
    // Success responses
    OK: 200,
    CREATED: 201,
    ACCEPTED: 202,
    NO_CONTENT: 204,

    // Client error responses
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    METHOD_NOT_ALLOWED: 405,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    TOO_MANY_REQUESTS: 429,

    // Server error responses
    INTERNAL_SERVER_ERROR: 500,
    NOT_IMPLEMENTED: 501,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
    GATEWAY_TIMEOUT: 504,
};

// =====================================
// USER ROLES & PERMISSIONS
// =====================================

export const USER_ROLES = {
    ADMIN: "admin",
    MODERATOR: "moderator",
    USER: "user",
    GUEST: "guest",
};

// Role hierarchy (higher number = more permissions)
export const ROLE_HIERARCHY = {
    [USER_ROLES.GUEST]: 0,
    [USER_ROLES.USER]: 1,
    [USER_ROLES.MODERATOR]: 2,
    [USER_ROLES.ADMIN]: 3,
};

// =====================================
// PAGINATION CONSTANTS
// =====================================

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;
export const MIN_PAGE_SIZE = 1;

// =====================================
// FILE UPLOAD CONSTANTS
// =====================================

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
export const ALLOWED_IMAGE_TYPES = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
];
export const ALLOWED_DOCUMENT_TYPES = [
    "application/pdf",
    "application/msword",
    "text/plain",
];

// =====================================
// VALIDATION CONSTANTS
// =====================================

export const PASSWORD_MIN_LENGTH = 8;
export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;

// =====================================
// CACHE DURATIONS (in seconds)
// =====================================

export const CACHE_DURATION = {
    SHORT: 5 * 60, // 5 minutes
    MEDIUM: 30 * 60, // 30 minutes
    LONG: 24 * 60 * 60, // 24 hours
    WEEK: 7 * 24 * 60 * 60, // 1 week
};
