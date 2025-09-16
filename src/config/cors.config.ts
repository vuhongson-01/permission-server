import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

export const corsConfig: CorsOptions = {
  // Allow all origins
  origin: '*',

  // Allowed HTTP methods
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],

  // Allow credentials (cookies, authorization headers, etc.)
  credentials: true,

  // Allowed headers
  allowedHeaders: [
    'Content-Type',
    'Accept',
    'Authorization',
    'X-Requested-With',
    'Origin',
    'X-CSRF-Token',
  ],

  // Exposed headers
  exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar'],

  // Preflight continue
  preflightContinue: false,

  // Options success status
  optionsSuccessStatus: 204,

  // Max age for preflight requests
  maxAge: 86400, // 24 hours
};

// Alternative configuration for specific origins (uncomment if needed)
export const corsConfigSpecific: CorsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:8080',
    'https://yourdomain.com',
  ],
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: [
    'Content-Type',
    'Accept',
    'Authorization',
    'X-Requested-With',
    'Origin',
    'X-CSRF-Token',
  ],
  exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar'],
  preflightContinue: false,
  optionsSuccessStatus: 204,
  maxAge: 86400,
};
