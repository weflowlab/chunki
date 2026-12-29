import type { NextConfig } from "next";

/** 옛 사이트(제로보드) 주소로 들어온 방문자를 새 페이지로 보낸다. 옛 제품 페이지 01~08의 순서다. */
const OLD_PRODUCT_PAGES = [
  "tennis-court", "artificial-turf", "running-track", "multi-purpose",
  "elastic-flooring", "inline-skate", "indoor-flooring", "gymnasium",
];
/** 지금은 취급하지 않아 제품소개에서 뺀 제품. 이 주소로 들어오면 제품소개 목록으로 보낸다. */
const RETIRED_PRODUCTS = ["artificial-turf", "running-track", "indoor-flooring", "gymnasium"];
const productPath = (slug: string) => (RETIRED_PRODUCTS.includes(slug) ? "/products" : `/products/${slug}`);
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
    // Vercel 이미지 변환(/_next/image)은 무료 한도(월 5,000회)를 넘으면 비용이 든다. 사이트 사진은 미리 WebP로 압축해 두었고,
    // 관리자 업로드도 브라우저에서 1600px WebP로 줄여 올리므로 변환을 쓰지 않는다.
    // 끄면 원본 파일이 그대로 나가므로, public/images에 새 사진을 넣을 때도 WebP로 압축해 가볍게 유지해야 한다.
    unoptimized: true,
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
        destination: productPath(slug),
        permanent: true,
      })),
      ...RETIRED_PRODUCTS.map((slug) => ({ source: `/products/${slug}`, destination: "/products", permanent: true })),
      oldBoard("zboard", "result", "/projects"),
      oldBoard("zboard", "pds", "/downloads"),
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
