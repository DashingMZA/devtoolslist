import { botListingText, getBots } from '../lib/data';
import { promptExcerpt } from '../lib/text';

/**
 * Machine-readable index of every listing, used by the client-side search
 * and bookmarks pages and documented on /developers/.
 */
export async function GET() {
  const bots = await getBots();
  return new Response(
    JSON.stringify({
      bots: bots.map((b) => ({
        slug: b.slug,
        name: b.name,
        category: b.category,
        excerpt: promptExcerpt(botListingText(b)),
        integrations: b.integrations,
        addedAt: b.addedAt,
      })),
    }),
    { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' } },
  );
}
