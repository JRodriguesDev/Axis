import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      // Se usar outro provedor OAuth (ex: GitHub) ou storage futuramente, basta adicionar aqui:
      // {
      //   protocol: 'https',
      //   hostname: 'avatars.githubusercontent.com',
      // },
    ],
  },
};

export default nextConfig;
