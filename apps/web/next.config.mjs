/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@stellar-paylink/sdk'],
  webpack: (config) => {
    config.resolve.symlinks = true;
    return config;
  },
};

export default nextConfig;
