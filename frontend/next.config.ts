import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,

  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  webpack: config => {
    config.resolve.fallback = {
      fs: false,
      net: false,
      tls: false,
    };

    config.externals = config.externals || [];
    config.externals.push("pino-pretty", "lokijs", "encoding");

    return config;
  },

  serverExternalPackages: ["ipfs-utils"],

  experimental: {
    optimizePackageImports: ["wagmi", "viem", "ethers"],
  },

  // ⚡ IMPORTANT FIX: allow external images for crypto UI
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cryptologos.cc",
      },
      {
        protocol: "https",
        hostname: "assets.coingecko.com",
      },
      {
        protocol: "https",
        hostname: "coin-images.coingecko.com",
      },
    ],
  },
};

const isIpfs = process.env.NEXT_PUBLIC_IPFS_BUILD === "true";

if (isIpfs) {
  nextConfig.output = "export";
  nextConfig.trailingSlash = true;

  nextConfig.images = {
    unoptimized: true,
  };
}

export default nextConfig;
