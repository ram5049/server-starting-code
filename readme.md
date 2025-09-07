# Express.js Production Template

A production-ready Express.js backend template with security best practices, error handling, and comprehensive middleware setup.

## Features

- 🔒 **Security First**: Helmet for security headers, CORS protection, rate limiting
- 🚀 **Performance**: Compression middleware, optimized configurations
- 🛡️ **Error Handling**: Comprehensive error handling with custom error classes
- 📝 **Validation**: Express-validator integration
- 🗄️ **Database**: MongoDB with Mongoose ODM
- 🔧 **Environment**: Proper environment configuration
- 📊 **Health Check**: Built-in health check endpoint
- 🏗️ **Clean Architecture**: Well-organized folder structure

## Quick Start

1. **Clone and Install**

    ```bash
    git clone <repository-url>
    cd template-express-js
    npm install
    ```

2. **Environment Setup**

    ```bash
    cp .env.example .env
    # Edit .env with your configurations
    ```

3. **Run Development Server**

    ```bash
    npm run dev
    ```

4. **Run Production Server**

    ```bash
    npm start
    ```

5. **Test Endpoints**
    ```bash
    npm run test:endpoints
    ```

## Project Structure

```
src/
├── app.js                 # Express app configuration
├── index.js              # Server entry point
├── constants.js          # Application constants
├── configs/              # Configuration files
│   ├── cors.config.js
│   ├── db.config.js
│   └── env.config.js
├── controllers/          # Route controllers
├── middlewares/          # Custom middlewares
│   ├── error.middleware.js
│   ├── security.middleware.js
│   └── validation.middleware.js
├── models/              # Database models
├── routes/              # API routes
└── utils/               # Utility functions
    ├── ApiError.util.js
    └── ApiResponse.util.js
```

## Environment Variables

Check `.env.example` for all available environment variables.

Required variables:

- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens

## Security Features

- **Helmet**: Sets various HTTP headers for security
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Prevents abuse with configurable limits
- **Input Validation**: Express-validator for request validation
- **Error Handling**: Secure error responses (no stack traces in production)

## API Endpoints

- `GET /health` - Health check endpoint
- `GET /api/*` - Your API routes (rate limited)

## Error Handling

The template includes comprehensive error handling:

- Custom `ApiError` class for consistent error responses
- Global error middleware with different error type handling
- Async error wrapper for route handlers
- Development vs production error responses

## Usage Examples

### Creating a Route with Validation

```javascript
import { body } from "express-validator";
import { handleValidationErrors } from "../middlewares/validation.middleware.js";
import { asyncHandler } from "../utils/ApiResponse.util.js";

const createUser = [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
    handleValidationErrors,
    asyncHandler(async (req, res) => {
        // Your route logic here
        res.json(new ApiResponse(201, user, "User created successfully"));
    }),
];
```

### Using Async Handler

```javascript
import { asyncHandler } from "../utils/ApiResponse.util.js";

app.get(
    "/api/users",
    asyncHandler(async (req, res) => {
        const users = await User.find();
        res.json(new ApiResponse(200, users));
    })
);
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC License
