// File: next.config.mjs
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\next.config.mjs
// LoanForge Documentation Platform
// Powered by skipLogic™ · Edson Technologies

import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: "standalone",
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.loanforge.io",
      },
    ],
  },
};

export default withMDX(config);
