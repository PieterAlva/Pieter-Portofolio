import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/rental-mobil",
        destination: "/projects/red-car",
        permanent: true,
      },
      {
        source: "/projects/capstone-sistem-informasi-apotek",
        destination: "/projects/sistem-informasi-apotek",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
