import type { NextConfig } from "next";
const config: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "reel-ref-try-the-look.vercel.app" },
    ],
  },
};
export default config;
