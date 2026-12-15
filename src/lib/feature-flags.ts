// This public flag is embedded in the client and static pages at build time.
export const blogEnabled = process.env.NEXT_PUBLIC_BLOG_ENABLED !== "false";
