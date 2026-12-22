import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about/", permanent: true },
    ];
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      // Keeps every *.vercel.app address out of search. It is matched by host name, so the production domain is never affected.
      { source: "/:path*", has: [{ type: "host", value: "(?<preview>.*\\.vercel\\.app)" }], headers: noindex },
      // For staging on any other host. Never set this on production.
      ...(process.env.SITE_NOINDEX === "true" ? [{ source: "/:path*", headers: noindex }] : []),
    ];
  },
};

export default nextConfig;
