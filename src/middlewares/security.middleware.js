/**
 * Security Middleware Configuration
 *
 * Provides security-focused middleware including:
 * - Rate limiting to prevent abuse
 * - Helmet for security headers
 * - Environment-specific configurations
 */

import helmet from "helmet";
import rateLimit from "express-rate-limit";
import {
    NODE_ENV,
    RATE_LIMIT_WINDOW_MS,
    RATE_LIMIT_MAX_REQUESTS,
} from "../configs/env.config.js";

// =====================================
// RATE LIMITING CONFIGURATION
// =====================================

/**
 * Rate limiter to prevent API abuse
 *
 * Limits requests per IP address within a time window.
 * More restrictive in production environments.
 */
export const rateLimiter = rateLimit({
    // Time window for rate limiting
    windowMs: RATE_LIMIT_WINDOW_MS,

    // Maximum requests per window per IP
    max: NODE_ENV === "production" ? RATE_LIMIT_MAX_REQUESTS : 1000,

    // Error message when limit exceeded
    message: {
        success: false,
        message: "Too many requests from this IP, please try again later.",
        retryAfter: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000), // seconds
    },

    // Send rate limit info in response headers
    standardHeaders: true,

    // Disable legacy headers for cleaner response
    legacyHeaders: false,

    // Skip successful requests in rate limit count
    skipSuccessfulRequests: false,

    // Skip failed requests in rate limit count
    skipFailedRequests: false,
});

// =====================================
// HELMET SECURITY HEADERS
// =====================================

/**
 * Helmet configuration for security headers
 *
 * Sets various HTTP headers to secure the application against
 * common vulnerabilities like XSS, clickjacking, etc.
 */
export const helmetConfig = helmet({
    // Content Security Policy
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https:"],
            scriptSrc: ["'self'", "https:"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https:"],
            fontSrc: ["'self'", "https:", "data:"],
            objectSrc: ["'none'"],
            mediaSrc: ["'self'"],
            frameSrc: ["'none'"],
        },
    },

    // Cross-Origin Embedder Policy (disable for API servers)
    crossOriginEmbedderPolicy: false,

    // Cross-Origin Resource Policy
    crossOriginResourcePolicy: { policy: "cross-origin" },

    // Disable X-Powered-By header
    hidePoweredBy: true,

    // HTTP Strict Transport Security (force HTTPS)
    hsts: {
        maxAge: 31536000, // 1 year
        includeSubDomains: true,
        preload: true,
    },

    // Prevent MIME type sniffing
    noSniff: true,

    // Prevent clickjacking
    frameguard: { action: "deny" },

    // XSS Protection
    xssFilter: true,
});
