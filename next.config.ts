import type { NextConfig } from "next";

/** 옛 사이트(제로보드) 주소로 들어온 방문자를 새 페이지로 보낸다. */
const OLD_PRODUCT_PAGES = [
  "tennis-court", "artificial-turf", "running-track", "multi-purpose",
  "elastic-flooring", "inline-skate", "indoor-flooring", "gymnasium",
];
const oldBoard = (path: string, id: string, destination: string, permanent = true) => ({
  source: `/board/${path}.php`,
  has: [{ type: "query" as const, key: "id", value: id }],
  destination,
  permanent,
});

/** 관리자에서 올린 시공실적 사진 (Neon Object Storage, public_read 버킷) */
const storage = process.env.AWS_ENDPOINT_URL_S3 && process.env.NEON_BUCKET
  ? { url: new URL(process.env.AWS_ENDPOINT_URL_S3), bucket: process.env.NEON_BUCKET }
  : null;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: storage
      ? [{ protocol: "https", hostname: storage.url.hostname, pathname: `/${storage.bucket}/projects/**` }]
      : [],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // 다른 사이트가 관리자 화면을 투명하게 겹쳐 클릭을 유도하지 못하게 한다.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.htm", destination: "/", permanent: true },
      { source: "/01company/:page(01|02|03).htm", destination: "/about", permanent: true },
      { source: "/01company/04.htm", destination: "/about/certificates", permanent: true },
      { source: "/01company/05.htm", destination: "/about/location", permanent: true },
      ...OLD_PRODUCT_PAGES.map((slug, i) => ({
        source: `/02product/0${i + 1}.htm`,
        destination: `/products/${slug}`,
        permanent: true,
      })),
      oldBoard("zboard", "result", "/projects"),
      oldBoard("zboard", "pds", "/products", false),
      oldBoard("write", "request", "/contact"),
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
