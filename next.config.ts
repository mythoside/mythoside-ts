import type { NextConfig } from "next";

// Tauri serves the static `out/` folder; there is no Node server at runtime.
// Cache Components and Partial Prefetching are not supported with static export.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
