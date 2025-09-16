const rateLimit = require('express-rate-limit');

// Configure rate limiter
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
  message: {
    error: {
      message: 'Too many requests from this IP, please try again later.',
      status: 429,
      retryAfter: '15 minutes'
    }
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  
  // Skip successful requests (only count failed/error requests)
  skipSuccessfulRequests: false,
  
  // Skip requests that don't need rate limiting (like health checks)
  skip: (req) => {
    // Skip rate limiting for health check endpoint
    return req.path === '/api/health';
  },
  
  // Custom key generator (default is IP address)
  keyGenerator: (req) => {
    return req.ip;
  },
  
  // Custom handler for when rate limit is exceeded
  handler: (req, res) => {
    console.log(`Rate limit exceeded for IP: ${req.ip}`);
    res.status(429).json({
      error: {
        message: 'Too many requests from this IP, please try again later.',
        status: 429,
        retryAfter: '15 minutes',
        limit: limiter.max,
        windowMs: limiter.windowMs
      }
    });
  },
  
  // Function to run on each request that doesn't exceed the rate limit
  onLimitReached: (req, res, options) => {
    console.log(`Rate limit reached for IP: ${req.ip}`);
  }
});

module.exports = limiter;