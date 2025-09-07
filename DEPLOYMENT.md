# Production Deployment Checklist

## Pre-Deployment

### Environment Setup

- [ ] Create production `.env` file with secure values
- [ ] Set `NODE_ENV=production`
- [ ] Generate strong JWT secret (min 32 characters)
- [ ] Configure production MongoDB URI
- [ ] Set appropriate PORT (usually 80 or 443)

### Security Review

- [ ] Review CORS allowed origins for production domains
- [ ] Adjust rate limiting for production traffic
- [ ] Ensure all sensitive data is in environment variables
- [ ] Review Helmet CSP settings for your frontend
- [ ] Enable HTTPS in production

### Database

- [ ] Set up production MongoDB database
- [ ] Configure database connection pooling
- [ ] Set up database backups
- [ ] Create database indexes for performance

### Monitoring & Logging

- [ ] Set up application logging (consider Winston)
- [ ] Configure error tracking (Sentry, etc.)
- [ ] Set up health monitoring
- [ ] Configure process monitoring (PM2, Docker, etc.)

## Deployment Steps

### Code Preparation

- [ ] Run `npm run format` to format code
- [ ] Run `npm run lint` to check for issues
- [ ] Run `npm test` to verify endpoints
- [ ] Update package.json version
- [ ] Create production build if needed

### Server Setup

- [ ] Install Node.js (v18+ recommended)
- [ ] Install PM2 for process management: `npm install -g pm2`
- [ ] Set up reverse proxy (Nginx/Apache)
- [ ] Configure SSL certificates
- [ ] Set up firewall rules

### Application Deployment

- [ ] Upload code to server
- [ ] Install dependencies: `npm ci --production`
- [ ] Set up environment variables
- [ ] Start application: `pm2 start src/index.js --name "api"`
- [ ] Configure PM2 auto-restart: `pm2 startup`

## Post-Deployment

### Verification

- [ ] Test health endpoint: `GET /health`
- [ ] Test API endpoints: `GET /api/v1`
- [ ] Verify 404 handling
- [ ] Test rate limiting
- [ ] Check CORS functionality
- [ ] Verify database connectivity

### Monitoring Setup

- [ ] Set up log rotation
- [ ] Configure alerts for server errors
- [ ] Monitor database performance
- [ ] Set up uptime monitoring

### Documentation

- [ ] Update API documentation
- [ ] Document deployment process
- [ ] Create troubleshooting guide
- [ ] Update team knowledge base

## Common Production Commands

```bash
# Start with PM2
pm2 start src/index.js --name "api" --env production

# Monitor logs
pm2 logs api

# Restart application
pm2 restart api

# Check status
pm2 status

# Save PM2 configuration
pm2 save

# Set up auto-restart on reboot
pm2 startup
```

## Environment Variables Template

```env
# Production Environment
NODE_ENV=production
PORT=3000

# Database
MONGO_URI=mongodb://username:password@host:port/database

# Security
JWT_SECRET=your-super-secure-jwt-secret-32-chars-minimum
JWT_EXPIRES_IN=7d

# CORS
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```
