import type { NextConfig } from "next";
import { API_ENDPOINTS } from "./src/lib/api/endpoints";

const landingPage = "/:page(home|features|find-nearby|contact-us|about-us|partner-with-us)";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/LandingPanel", destination: "/home", permanent: true },
      {
        source: `/LandingPanel${landingPage}`,
        destination: "/:page",
        permanent: true,
      },
    ];
  },
  // Keep existing bookmarks and cached pages working after the asset move.
  async rewrites() {
    return [
      { source: API_ENDPOINTS.chargers, destination: "/LandingPanel/find-nearby/chargers" },
      { source: landingPage, destination: "/LandingPanel/:page" },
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
