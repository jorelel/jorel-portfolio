import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to /out that can be
// hosted anywhere (Vercel, GitHub Pages, Netlify).
// For GitHub Pages under a repo path, build with BASE_PATH=/repo-name.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
