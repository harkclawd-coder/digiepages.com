import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: next.config headers() and redirects() do not run in production.
  // Edge headers and redirects live in public/_headers and public/_redirects.
  output: "export",
  trailingSlash: false,
  images: {
    unoptimized: true, // Required for static exports since there is no Node server to resize images
  },
};

export default nextConfig;

