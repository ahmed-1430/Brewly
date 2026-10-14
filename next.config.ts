import type { NextConfig } from 'next';

const config: NextConfig = {
  // Keep production output separate from an active development server.
  distDir: process.env.NODE_ENV === 'production' ? '.next-production' : '.next',
  images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] },
};

export default config;


