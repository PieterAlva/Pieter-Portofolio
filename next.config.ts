import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/Pieter%20Alva%20Pradana-CV%20Revisi.pdf",
        destination: "/Pieter%20Alva%20Pradana-CV.New.pdf",
        permanent: false,
      },
      {
        source: "/projects/rental-mobil",
        destination: "/projects/pieter-rentcar",
        permanent: true,
      },
      {
        source: "/projects/red-car",
        destination: "/projects/pieter-rentcar",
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
