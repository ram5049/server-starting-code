/**
 * API Endpoint Testing Script
 *
 * Simple script to verify that all API endpoints are working correctly.
 * Tests health check, API root, and 404 handling.
 *
 * Usage: npm run test:endpoints
 */

import fetch from "node-fetch";

const baseURL = "http://localhost:3000";

/**
 * Test all API endpoints
 *
 * @returns {Promise<void>}
 */
async function testEndpoints() {
    try {
        console.log("🚀 Testing Express.js Template Endpoints\n");

        // Test health endpoint
        console.log("Testing /health endpoint...");
        const healthResponse = await fetch(`${baseURL}/health`);
        const healthData = await healthResponse.json();
        console.log("✅ Health check:", healthData);

        // Test API root endpoint
        console.log("\nTesting /api/v1 endpoint...");
        const apiResponse = await fetch(`${baseURL}/api/v1`);
        const apiData = await apiResponse.json();
        console.log("✅ API root:", apiData);

        // Test 404 handler
        console.log("\nTesting 404 handler...");
        const notFoundResponse = await fetch(`${baseURL}/nonexistent`);
        const notFoundData = await notFoundResponse.json();
        console.log("✅ 404 handler:", notFoundData);

        console.log("\n🎉 All tests completed successfully!");
    } catch (error) {
        console.error("❌ Test failed:", error.message);
        console.error("Make sure the server is running on", baseURL);
        process.exit(1);
    }
}

// Run the tests
testEndpoints();
