import type { NextConfig } from "next";

function apiImageHost(): string {
  const raw =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/v1\/?$/, "") ??
    "https://admin.rajeshcodes.in";
  try {
    return new URL(raw).hostname;
  } catch {
    return "admin.rajeshcodes.in";
  }
}

function apiProxyTarget(): string {
  const raw =
    process.env.API_PROXY_TARGET ??
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/v1\/?$/, "") ??
    "https://admin.rajeshcodes.in";
  return raw.replace(/\/$/, "");
}

function apiImageOrigin(): string {
  return apiProxyTarget();
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: apiImageHost() },
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/archive", permanent: true },
      { source: "/blog/:slug", destination: "/archive/:slug", permanent: true },
      // Old query topic URLs → clean topic paths (helps GSC consolidate)
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "React.js" }],
        destination: "/topics/reactjs",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "Laravel" }],
        destination: "/topics/laravel",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "UI/UX" }],
        destination: "/topics/ui-ux",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "Ecommerce" }],
        destination: "/topics/ecommerce",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "APIs" }],
        destination: "/topics/apis",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "SaaS" }],
        destination: "/topics/saas",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "Startup" }],
        destination: "/topics/startup",
        permanent: true,
      },
      {
        source: "/archive",
        has: [{ type: "query", key: "topic", value: "Frontend" }],
        destination: "/topics/frontend",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const target = apiImageOrigin();
    return [
      {
        source: "/api-proxy/:path*",
        destination: `${target}/api/:path*`,
      },
      {
        source: "/storage/:path*",
        destination: `${target}/storage/:path*`,
      },
      {
        source: "/media/:path*",
        destination: `${target}/media/:path*`,
      },
    ];
  },
};

export default nextConfig;
