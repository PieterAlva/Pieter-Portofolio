import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["node-llama-cpp"],
  outputFileTracingIncludes: {
    "/api/chat": [
      "./node_modules/@node-llama-cpp/linux-x64/**/*",
      "./node_modules/node-llama-cpp/llama/*.json",
      "./node_modules/node-llama-cpp/dist/**/*.js",
      "./node_modules/node-llama-cpp/dist/**/*.json",
    ],
  },
  outputFileTracingExcludes: {
    "/api/chat": [
      "./node_modules/@node-llama-cpp/*-cuda*/**/*",
      "./node_modules/@node-llama-cpp/*-vulkan/**/*",
      "./node_modules/node-llama-cpp/llama/gitRelease.bundle",
    ],
  },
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
