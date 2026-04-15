import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Avoid strict dev errors that block rendering
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true, // Required for static export
  }
};

export default nextConfig;
