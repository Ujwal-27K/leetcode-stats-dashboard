export const LEETCODE_BASE_URL = 'https://leetcode.com';
export const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';
export const LEETCODE_PROBLEMS_URL = 'https://leetcode.com/problems';

// Difficulty levels
export const DIFFICULTY_LEVELS = {
  EASY: 'Easy',
  MEDIUM: 'Medium', 
  HARD: 'Hard'
};

// Status types
export const PROBLEM_STATUS = {
  SOLVED: 'Solved',
  ATTEMPTED: 'Attempted',
  NOT_ATTEMPTED: 'Not Attempted'
};

// API endpoints
export const API_ENDPOINTS = {
  HEALTH: '/api/health',
  USER_STATS: '/api/stats/:username',
  DOWNLOAD_CSV: '/api/stats/:username/csv'
};

// Table configuration
export const TABLE_CONFIG = {
  DEFAULT_ROWS_PER_PAGE: 10,
  ROWS_PER_PAGE_OPTIONS: [5, 10, 25, 50],
  DEFAULT_ORDER_BY: 'questionNumber',
  DEFAULT_ORDER: 'asc'
};

// Colors for difficulty levels
export const DIFFICULTY_COLORS = {
  [DIFFICULTY_LEVELS.EASY]: '#00b04f',    // Green
  [DIFFICULTY_LEVELS.MEDIUM]: '#ffb800',  // Orange  
  [DIFFICULTY_LEVELS.HARD]: '#ff375f'     // Red
};

// Rate limiting
export const RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  MAX_REQUESTS: 100
};

// Cache settings
export const CACHE_CONFIG = {
  TTL: 5 * 60 * 1000, // 5 minutes
  MAX_SIZE: 100       // Maximum cached items
};

// GraphQL query limits
export const GRAPHQL_LIMITS = {
  PROBLEMS_PER_BATCH: 100,
  MAX_BATCHES: 50,
  REQUEST_DELAY: 1000 // 1 second between requests
};

// File export settings
export const EXPORT_CONFIG = {
  CSV_HEADERS: ['Question Number', 'Question Name', 'Difficulty Level', 'Status', 'LeetCode URL'],
  MAX_EXPORT_SIZE: 10000,
  FILENAME_DATE_FORMAT: 'YYYY-MM-DD'
};

// Error messages
export const ERROR_MESSAGES = {
  USER_NOT_FOUND: 'LeetCode user not found. Please check the username and try again.',
  RATE_LIMIT_EXCEEDED: 'Rate limit exceeded. Please wait a moment before trying again.',
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_USERNAME: 'Invalid username format. Username can only contain letters, numbers, underscores, and hyphens.',
  NO_DATA: 'No data found for this user.',
  EXPORT_FAILED: 'Failed to export data. Please try again.'
};

// Success messages
export const SUCCESS_MESSAGES = {
  DATA_FETCHED: 'Successfully fetched LeetCode statistics.',
  CSV_EXPORTED: 'CSV file has been downloaded successfully.',
  HEALTH_CHECK: 'API is running successfully.'
};

// Regex patterns
export const VALIDATION_PATTERNS = {
  USERNAME: /^[a-zA-Z0-9_-]+$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

// Environment variables
export const ENV_VARS = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  LEETCODE_GRAPHQL_URL: process.env.LEETCODE_GRAPHQL_URL || LEETCODE_GRAPHQL_URL
};

export default {
  LEETCODE_BASE_URL,
  LEETCODE_GRAPHQL_URL,
  DIFFICULTY_LEVELS,
  PROBLEM_STATUS,
  API_ENDPOINTS,
  TABLE_CONFIG,
  DIFFICULTY_COLORS,
  RATE_LIMIT,
  CACHE_CONFIG,
  GRAPHQL_LIMITS,
  EXPORT_CONFIG,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION_PATTERNS,
  ENV_VARS
};