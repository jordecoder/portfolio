import type { NextConfig } from "next";

const config: NextConfig = {
  distDir: process.env.NEXT_DIST || ".next",
  poweredByHeader: false,
  /** Addresses that were public before. Links to them still arrive somewhere useful. */
  async redirects() {
    return [
      { source: "/fit", destination: "/", permanent: false },
      ...["", "-ai", "-software"].map((end) => ({ source: `/jordan-goh-resume${end}.pdf`, destination: "/resume", permanent: false })),
    ];
  },
};
export default config;
