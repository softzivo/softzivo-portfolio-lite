import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `npm run build` writes plain files to `out/`, so any web host can serve them.
  output: "export",
  // Every page becomes a folder with an index.html, which simple hosts expect.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
