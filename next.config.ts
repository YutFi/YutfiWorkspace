import type { NextConfig } from "next";

// Static export: `npm run build` produces a plain HTML site in /out.
// No server, database or paid service is needed.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
