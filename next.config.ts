import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Removed static export for proper Vercel deployment with Supabase
  images: {
    // Vercel automatically optimizes images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.readdy.ai',
      },
    ],
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
};

export default nextConfig;
