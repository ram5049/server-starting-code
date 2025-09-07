/**
 * Express Application Configuration
 *
 * This file sets up the Express application with:
 * - Security middleware (Helmet, CORS, Rate limiting)
 * - Performance optimizations (Compression)
 * - Request parsing and validation
 * - Route definitions and error handling
 */

// Core dependencies
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";

// Custom middleware and configurations
import { errorHandler } from "./middlewares/error.middleware.js";
import { corsOptions } from "./configs/cors.config.js";
import {
    helmetConfig,
    rateLimiter,
} from "./middlewares/security.middleware.js";
import { NODE_ENV } from "./configs/env.config.js";

// Route imports
import apiRoutes from "./routes/index.js";

const app = express();

// =====================================
// SECURITY MIDDLEWARE (Applied First)
// =====================================

// Set security headers
app.use(helmetConfig);

// Apply rate limiting to API routes only
app.use("/api", rateLimiter);

// Configure CORS with custom options
app.use(cors(corsOptions));

// =====================================
// PERFORMANCE & PARSING MIDDLEWARE
// =====================================

// Enable gzip compression for responses
app.use(compression());

// Parse JSON requests with size limit
app.use(express.json({ limit: "16kb" }));

// Parse URL-encoded data with size limit
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// Serve static files from public directory
app.use(express.static("public"));

// Parse cookies in requests
app.use(cookieParser());

// =====================================
// APPLICATION ROUTES
// =====================================

// Health check endpoint (not rate limited)
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy",
        timestamp: new Date().toISOString(),
        environment: NODE_ENV,
    });
});

// Mount API routes under /api/v1
app.use("/api/v1", apiRoutes);

// =====================================
// ERROR HANDLING
// =====================================

// Handle 404 for unmatched routes
app.all("*", (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`,
    });
});

// Global error handler (must be last)
app.use(errorHandler);

export { app };
