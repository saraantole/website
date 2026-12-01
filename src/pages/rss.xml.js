import { SUBSTACK_RSS_FEED } from "../config";

// The posts live on Substack, so the feed does too. Readers that subscribed to
// /rss.xml are sent there for good.
export const prerender = false;

export function GET() {
	return Response.redirect(SUBSTACK_RSS_FEED, 301);
}
