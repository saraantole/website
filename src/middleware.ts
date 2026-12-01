import { defineMiddleware } from "astro:middleware";

// The blog pages read Substack's feed on each request. Vercel's edge keeps a
// good page for 10 minutes and, after that, keeps serving the last good copy
// for up to a day while it fetches a fresh one in the background. Visitors
// don't wait on Substack, and a short Substack outage doesn't reach them.
const BLOG_CACHE = "public, s-maxage=600, stale-while-revalidate=86400";

const isBlog = (path: string) => path === "/blog" || path.startsWith("/blog/");

export const onRequest = defineMiddleware(async (context, next) => {
  if (!isBlog(context.url.pathname)) return next();

  try {
    const response = await next();
    if (response.status === 200) response.headers.set("Cache-Control", BLOG_CACHE);
    return response;
  } catch (error) {
    // Feed down and no cached copy at the edge: say "try again", never cached.
    console.error("Blog page failed:", error);
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>Blog</title><p style="font-family:sans-serif;padding:2rem">The blog couldn\'t load just now. Please try again in a minute.</p>',
      {
        status: 503,
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Retry-After": "60" },
      },
    );
  }
});
