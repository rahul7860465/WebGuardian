/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
      unoptimized: true,
    },
    basePath: '/WebGuardian',
    assetPrefix: '/WebGuardian/',
  };
  
  module.exports = nextConfig;
  