import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: process.env.AETHERIS_PAGES === "1" ? "export" : undefined,
};

export default nextConfig;
