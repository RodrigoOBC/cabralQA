import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Demo content should not be indexed before the owner personalizes it.
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
