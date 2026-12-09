/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/SHIPYARD", // must match your exact GitHub repo name
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;