import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.icons8.com" },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/skyhomevietnam/**",
      },
    ],
    loader: "custom",
    loaderFile: "./gcsLoader.ts",
  },
};
export default nextConfig;
