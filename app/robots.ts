import type { MetadataRoute } from "next";
import { site } from "@/lib/seo";

export const dynamic = "force-static";

// Search engines and AI search bots may read the site; bots that collect text to train AI models may not.
const training = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: training, disallow: "/" }, { userAgent: "*", allow: "/" }],
    sitemap: `${site}/sitemap.xml`,
  };
}
