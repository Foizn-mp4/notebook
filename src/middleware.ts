// This file exports a middleware function from next-auth
// It will automatically protect routes
export { default } from 'next-auth/middleware';

// This config specifies which routes to protect
export const config = {
  matcher: [
    '/dashboard/:path*', // Protect all routes under /dashboard
    '/profile', // Protect a single /profile route
  ],
};