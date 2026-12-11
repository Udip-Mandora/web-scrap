import type { NextConfig } from "next";

/* On GitHub Pages the site is served from /<repo-name>/. The deploy workflow passes that path in;
   locally it is empty, so `bun run dev` and `bun run build` work at the root. */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
