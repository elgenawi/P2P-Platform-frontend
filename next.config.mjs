/** @type {import('next').NextConfig} */
import withPWAInit from "@ducanh2912/next-pwa";
const PWA_STATUS = "0"; // PWA_STATUS '1' is enabled, '0' is disabled
const environment = {
  BASE_URL: "http://38.242.206.52:9595/", // Base API URL
  PWA: PWA_STATUS,
};

const withPWA = withPWAInit({
  dest: "public", // Destination for the service worker
  // Other PWA configurations can be added here
});

const nextConfig = {
  env: environment,
  // Other Next.js configurations can be added here
  experimental: {
    externalMiddlewareRewritesResolve: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://38.242.206.52:9595/api/:path*'
      }
    ];
  }
};

export default parseInt(PWA_STATUS) === 1 ? withPWA(nextConfig) : nextConfig;
