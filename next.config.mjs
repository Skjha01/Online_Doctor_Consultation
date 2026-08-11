/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false; // disable webpack cache in dev
    }
    return config;
  },
};

export default nextConfig;
