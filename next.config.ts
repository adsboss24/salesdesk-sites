import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "seo.salesdesk-ai.com",
      },
      {
        protocol: "https",
        hostname: "sites.salesdesk-ai.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/minmax-media",
        destination: "https://minmax-salesdesk.vercel.app/",
        permanent: true,
      },
      {
        source: "/minmax-media/:path*",
        destination: "https://minmax-salesdesk.vercel.app/",
        permanent: true,
      },
      {
        source: "/ice-benz-ttc-ubon",
        destination: "https://smart-ttc-motor-ubon.vercel.app/",
        permanent: true,
      },
      {
        source: "/ice-benz-ttc-ubon/:path*",
        destination: "https://smart-ttc-motor-ubon.vercel.app/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
