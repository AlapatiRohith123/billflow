import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  transpilePackages: ["@billflow/shared", "recharts"],
  typedRoutes: true,
};

export default nextConfig;
