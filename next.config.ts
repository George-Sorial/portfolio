import type { NextConfig } from "next";
import createMDX from "@next/mdx";

/**
 * Fully static build. `next build` writes a self-contained site to `out/`
 * that runs unchanged on Vercel, GitHub Pages, Cloudflare Pages or Netlify.
 *
 * BASE_PATH is optional and only needed when the site is served from a
 * sub-path (e.g. a GitHub Pages *project* site at /portfolio). Leave it unset
 * for Vercel, a custom domain, or a GitHub Pages user site.
 */
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  poweredByHeader: false,
  reactStrictMode: true,
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
