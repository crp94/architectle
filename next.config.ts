import type { NextConfig } from "next";

// Every page lives at app/[lang]/... and is built once per language.
// English keeps the bare addresses the site launched with.
const PAGES = [
  "/", "/unlimited", "/past", "/themes", "/themes/:slug", "/about",
  "/buildings", "/architects", "/movements",
  "/building/:slug", "/architect/:slug", "/movement/:slug",
];
const under = (prefix: string, path: string) => (path === "/" ? prefix : `${prefix}${path}`);

const nextConfig: NextConfig = {
  // Curated photographs are committed as AVIF and served as they are, which
  // avoids Vercel's on-demand Image Optimization quota.
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  async rewrites() {
    return {
      beforeFiles: PAGES.map((source) => ({ source, destination: under("/en", source) })),
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    const old = (lang: string) => ({ type: "query" as const, key: "lang", value: lang });
    const unlimited = { type: "query" as const, key: "mode", value: "unlimited" };
    return [
      // Addresses from before languages had their own paths.
      ...["es", "it"].map((l) => ({ source: "/", has: [unlimited, old(l)], destination: `/${l}/unlimited`, permanent: true })),
      { source: "/", has: [unlimited], destination: "/unlimited", permanent: true },
      ...["es", "it"].flatMap((l) => PAGES.map((source) => ({
        source, has: [old(l)], destination: under(`/${l}`, source), permanent: true,
      }))),
      // One address per English page.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
