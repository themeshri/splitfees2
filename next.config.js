/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@bagwork/db", "@bagwork/scoring", "@bagwork/solana"],
  images: {
    domains: ["pump.fun", "pbs.twimg.com", "abs.twimg.com"],
  },
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client"],
  },
}

module.exports = nextConfig