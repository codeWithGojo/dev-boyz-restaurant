import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  // Photos are resized by the Unsplash CDN itself, see lib/image-loader.ts
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
  outputFileTracingRoot: path.resolve("."),
};
export default config;
