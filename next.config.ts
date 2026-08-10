import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // images: {
  //   // 1. Allow external image domains securely
  //   remotePatterns: [
  //     {
  //       protocol: "https",
  //       hostname: "example.com",
  //       port: "",
  //       pathname: "/images/**",
  //     },
  //   ],
  //   // 2. Control image optimization formats
  //   formats: ["image/avif", "image/webp"],
  //   // 3. Prevent automatic optimization (if exporting a static site)
  //   unoptimized: false,
  // },
};

export default nextConfig;
