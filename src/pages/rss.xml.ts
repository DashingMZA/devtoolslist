import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { getBots } from '../lib/data';
import { botDescription } from '../lib/seo';
import { escapeXml } from '../lib/xml';

export const GET: APIRoute = async () => {
  const bots = (await getBots()).slice(0, 30);
  const items = bots
    .map(
      (bot) =>
        `  <item><title>${escapeXml(bot.name)}</title>` +
        `<link>${SITE.url}/bots/${bot.slug}/</link>` +
        `<guid>${SITE.url}/bots/${bot.slug}/</guid>` +
        `<description>${escapeXml(botDescription(bot))}</description>` +
        `<pubDate>${new Date(bot.addedAt).toUTCString()}</pubDate></item>`,
    )
    .join('\n');

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${escapeXml(SITE.wordmark)} — new bot prompts</title>`,
    `    <link>${SITE.url}/</link>`,
    `    <description>${escapeXml(SITE.tagline)}</description>`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
