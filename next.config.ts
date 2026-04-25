import type { NextConfig } from "next";
import { realpathSync } from "fs";

const nextConfig: NextConfig = {
  turbopack: {
    root: realpathSync(process.cwd()),
  },
};

export default nextConfig;
