import type { NextConfig } from "next";

// Static export: the site has no server code, so `next build` writes plain files to out/ for Cloudflare Pages.
// The design lab (app/design-lab/**/page.lab.tsx) is a working tool, built only by `next dev`, never deployed.
const dev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  output: dev ? undefined : "export", // some lab pages read the URL, which an export cannot
  images: { unoptimized: true }, // no image server on a static host; the screenshots are already sized JPEGs
  pageExtensions: dev ? ["lab.tsx", "tsx", "ts"] : ["tsx", "ts"],
};

export default nextConfig;
