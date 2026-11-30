import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(isGitHubPagesBuild ? { basePath: "/NEXT-BITES" } : {}),
};

export default nextConfig;
