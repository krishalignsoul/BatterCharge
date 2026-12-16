import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep existing bookmarks and cached pages working after the asset move.
  async rewrites() {
    return [
      { source: "/images/battercharge-footer-wordmark.jpg", destination: "/common/battercharge-wordmark.png" },
      { source: "/images/:path*", destination: "/LandingPanel/images/:path*" },
      { source: "/videos/:path*", destination: "/LandingPanel/videos/:path*" },
    ];
  },
  allowedDevOrigins: ["192.168.1.8", "192.168.1.11", "192.168.1.*"],
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
