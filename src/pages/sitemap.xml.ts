import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { CATEGORIES } from '../lib/constants';
import { getBots } from '../lib/data';
import { botLastModified, categorySlug, listIntegrations, newestBotDate } from '../lib/seo';
import { escapeXml } from '../lib/xml';

export const GET: APIRoute = async () => {
  const bots = await getBots();
  const newest = newestBotDate(bots) ?? new Date().toISOString();
  const urls: Array<{ loc: string; lastmod?: string; changefreq?: string; priority?: string }> = [
    { loc: `${SITE.url}/`, lastmod: newest, changefreq: 'daily', priority: '1.0' },
    { loc: `${SITE.url}/bots/`, lastmod: newest, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE.url}/categories/`, changefreq: 'weekly', priority: '0.7' },
    { loc: `${SITE.url}/integrations/`, changefreq: 'weekly', priority: '0.7' },
    { loc: `${SITE.url}/search/`, changefreq: 'monthly', priority: '0.3' },
    { loc: `${SITE.url}/submit/`, changefreq: 'monthly', priority: '0.6' },
    { loc: `${SITE.url}/bookmarks/`, changefreq: 'monthly', priority: '0.3' },
    { loc: `${SITE.url}/about/`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${SITE.url}/privacy/`, changefreq: 'yearly', priority: '0.3' },
    { loc: `${SITE.url}/contact/`, changefreq: 'monthly', priority: '0.3' },
    { loc: `${SITE.url}/developers/`, changefreq: 'monthly', priority: '0.5' },
  ];
  const pageCount = Math.ceil(bots.length / 30);
  for (let n = 2; n <= pageCount; n++) {
    urls.push({ loc: `${SITE.url}/bots/${n}/`, lastmod: newest, changefreq: 'daily', priority: '0.6' });
  }
  for (const category of CATEGORIES) {
    urls.push({
      loc: `${SITE.url}/categories/${categorySlug(category)}/`,
      lastmod: newest,
      changefreq: 'daily',
      priority: '0.8',
    });
  }
  // Slugs are deduplicated: two frontmatter spellings can share one slug.
  const integrationSlugs = [...new Set(listIntegrations(bots, 1).map(({ slug }) => slug))];
  for (const slug of integrationSlugs) {
    urls.push({
      loc: `${SITE.url}/integrations/${slug}/`,
      lastmod: newest,
      changefreq: 'daily',
      priority: '0.6',
    });
  }
  for (const bot of bots) {
    urls.push({
      loc: `${SITE.url}/bots/${bot.slug}/`,
      lastmod: botLastModified(bot),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${escapeXml(u.loc)}</loc>` +
        (u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : '') +
        (u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : '') +
        (u.priority ? `<priority>${u.priority}</priority>` : '') +
        '</url>',
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
