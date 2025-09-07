/**
 * API Routes Index
 *
 * Central routing file that organizes and mounts all API routes.
 * Provides API information endpoint and route organization.
 */

import express from "express";
import { ApiResponse } from "../utils/ApiResponse.util.js";

// Import route modules (uncomment as you create them)
// import userRoutes from "./user.routes.js";
// import authRoutes from "./auth.routes.js";
// import productRoutes from "./product.routes.js";

const router = express.Router();

// =====================================
// API ROOT ENDPOINT
// =====================================

/**
 * API information endpoint
 *
 * Provides basic information about the API including version,
 * available endpoints, and current status.
 */
router.get("/", (req, res) => {
    const apiInfo = {
        name: "Express Production Template API",
        version: "1.0.0",
        description: "Production-ready Express.js backend API",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date().toISOString(),
        endpoints: {
            health: "/health",
            api: "/api/v1",
            // Add your endpoints here as you create them
            // users: "/api/v1/users",
            // auth: "/api/v1/auth",
        },
        documentation: "/api/v1/docs", // Add when you implement API docs
    };

    res.json(new ApiResponse(200, apiInfo, "API is operational"));
});

// =====================================
// ROUTE MOUNTING
// =====================================

// Mount your route modules here as you create them
// router.use("/auth", authRoutes);
// router.use("/users", userRoutes);
// router.use("/products", productRoutes);

// Example of how to mount routes with different middleware:
// router.use("/admin", requireAuth, requireAdmin, adminRoutes);
// router.use("/public", publicRoutes);

export default router;
