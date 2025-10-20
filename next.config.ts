import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd292ziq7olgvdp.cloudfront.net',
        port: '',
        pathname: '**',
      },
    ],
  },
};

export default nextConfig;
