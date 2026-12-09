import { getCollection } from 'astro:content';
import { slugify, type Category } from './constants';
import { resolveSources, type Source } from './sources';

export interface Bot {
  slug: string;
  name: string;
  category: Category;
  addedAt: string;
  updatedAt?: string;
  /** Whose setup/prompt this is. Absent for anonymous/deleted sources. */
  contributor?: string;
  /** Where the contributor handle links (X profile, blog…). Defaults to GitHub. */
  contributorUrl?: string;
  /** X handle of whoever tagged/submitted someone else's setup. */
  scoutedBy?: string;
  integrations: string[];
  /**
   * Copy-paste instructions for the agent. Empty when the listing only has a
   * public description (typical grok_share_url blurbs from x.ai).
   */
  prompt: string;
  /**
   * Public blurb about what the bot does. Distinct from `prompt` — never treat
   * as copy-paste instructions.
   */
  description?: string;
  url?: string;
  /** Official Grok Bot share/preview URL on x.ai, when the creator published one. */
  grokShareUrl?: string;
  addedVia?: string;
  sources: Source[];
}

/** Text to show in cards/feeds: prefer the real prompt, else the public description. */
export function botListingText(bot: Pick<Bot, 'prompt' | 'description'>): string {
  return bot.prompt.trim() || bot.description?.trim() || '';
}

/** True when the listing has copy-paste prompt instructions. */
export function botHasPrompt(bot: Pick<Bot, 'prompt'>): boolean {
  return bot.prompt.trim().length > 0;
}

/**
 * Icons mirrored into public/icons/, keyed by file stem (`slack`,
 * `github-dark`, …). Discovered at build time so the extension (svg/png)
 * never has to be known here.
 */
const ICON_FILES = new Map<string, string>();
for (const path of Object.keys(import.meta.glob('../../public/icons/*'))) {
  const file = path.slice(path.lastIndexOf('/') + 1);
  ICON_FILES.set(file.slice(0, file.lastIndexOf('.')), `/icons/${file}`);
}

export interface ToolIcon {
  /** Path under public/ for light backgrounds. */
  light: string;
  /** Variant for the dark theme — only mono logos ship one. */
  dark?: string;
}

/** Brand icon for a tool, or null when we don't have one. */
export function toolIcon(name: string): ToolIcon | null {
  const slug = slugify(name);
  const light = ICON_FILES.get(slug);
  if (!light) return null;
  const dark = ICON_FILES.get(`${slug}-dark`);
  return dark ? { light, dark } : { light };
}

/** All bots, newest first. */
export async function getBots(): Promise<Bot[]> {
  const entries = await getCollection('bots');
  const bots = entries.map((e) => {
    const explicitSources = e.data.sources?.map((source) => ({
      kind: source.kind,
      url: source.url,
      startSeconds: source.start_seconds,
    }));
    return {
      slug: e.id,
      name: e.data.name,
      category: e.data.category,
      addedAt: e.data.added_at,
      updatedAt: e.data.updated_at,
      contributor: e.data.contributor,
      contributorUrl: e.data.contributor_url,
      scoutedBy: e.data.scouted_by,
      integrations: e.data.integrations,
      prompt: (e.body ?? '').trim(),
      description: e.data.description?.trim() || undefined,
      url: e.data.url,
      grokShareUrl: e.data.grok_share_url,
      addedVia: e.data.added_via,
      sources: resolveSources(explicitSources, e.data.added_via),
    };
  });
  return bots.sort((a, b) => b.addedAt.localeCompare(a.addedAt) || a.name.localeCompare(b.name));
}

/** All bots A–Z (for the search index and sitemap). */
export async function getBotsAZ(): Promise<Bot[]> {
  const bots = await getBots();
  return [...bots].sort((a, b) => a.name.localeCompare(b.name));
}
