import type { NextConfig } from "next";

/**
 * InfinityFree serves static files only, so the site is exported as plain HTML:
 * `npm run build` writes everything to out/, and out/* is uploaded to htdocs/.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /kk/ -> out/kk/index.html, which Apache serves without rewrites
  images: { unoptimized: true }, // no image server on static hosting
  reactStrictMode: true,
};

export default nextConfig;
