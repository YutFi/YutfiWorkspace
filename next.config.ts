import type { NextConfig } from "next";

// Static export: `npm run build` produces a plain HTML site in /out.
// No server, database or paid service is needed.
// BASE_PATH is set only by the GitHub Pages workflow (site lives under /YutfiWorkspace).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: process.env.BASE_PATH || undefined,
};

export default nextConfig;
