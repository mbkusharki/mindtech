import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/mindtech",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
