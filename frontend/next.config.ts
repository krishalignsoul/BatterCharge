import type { NextConfig } from "next";
import { ASSETS } from "./src/constants/assets";
import { LANDING_ROUTES } from "./src/constants/routes";
import { API_ENDPOINTS } from "./src/lib/api/endpoints";

const landingPage = "/:page(home|features|find-nearby|contact-us|about-us|partner-with-us|blog)";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/LandingPanel", destination: LANDING_ROUTES.home, permanent: true },
    ];
  },
  // Keep existing bookmarks and cached pages working after the asset move.
  async rewrites() {
    return [
      { source: API_ENDPOINTS.chargers, destination: "/LandingPanel/find-nearby/chargers" },
      { source: landingPage, destination: "/LandingPanel/:page" },
      { source: "/blog/:slug", destination: `${LANDING_ROUTES.blog}/:slug` },
      { source: "/images/battercharge-footer-wordmark.jpg", destination: ASSETS.images.batterchargeWordmark },
      { source: "/common/battercharge-wordmark.png", destination: ASSETS.images.batterchargeWordmark },
      { source: "/images/:path*", destination: "/LandingPanel/images/:path*" },
      { source: "/videos/:path*", destination: "/LandingPanel/videos/:path*" },
    ];
  },
  allowedDevOrigins: ["127.0.0.1", "192.168.1.8", "192.168.1.11", "192.168.1.*"],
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
