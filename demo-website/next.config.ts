import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to out/ (works on GitHub Pages, Netlify or Vercel).
// On GitHub Pages under a sub-folder, set NEXT_PUBLIC_BASE_PATH=/<repo-name> when building.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
