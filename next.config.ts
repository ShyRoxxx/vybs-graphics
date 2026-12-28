import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /* Seiten aus der Zeit als Vybs Graphics */
  async redirects() {
    return [
      { source: "/leistungen", destination: "/", permanent: true },
      { source: "/portfolio", destination: "/", permanent: true },
      { source: "/faq", destination: "/#fragen", permanent: true },
      { source: "/ueber-mich", destination: "/ueber", permanent: true },
      { source: "/kostenloses-beispiel", destination: "/kontakt", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
