import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true
  },
  transpilePackages: ["@the-check/shared", "@the-check/matching", "@the-check/providers"]
};

export default nextConfig;
