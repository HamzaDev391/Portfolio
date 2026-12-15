import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: { useTypeScriptCli: false, webpackBuildWorker: false },
};

export default nextConfig;
