import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Curated building photography is already committed as AVIF. Serving those
  // static assets directly avoids Vercel's on-demand Image Optimization quota
  // while retaining next/image's sizing and lazy-loading behaviour.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
