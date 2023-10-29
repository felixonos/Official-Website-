/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // trailingSlash: true,
  experimental: {
    optionalCatchAll: true,
  },
};

module.exports = nextConfig;

