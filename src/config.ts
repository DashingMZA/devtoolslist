/**
 * Every branded string, URL and knob for DevToolsList lives here.
 * The bot catalog data comes from botdirectory.ai (see README.md) — the
 * listings, prompts and contributor credits are that project's data,
 * republished here under its open-source license.
 */

export const SITE_URL = 'https://devtoolslist.bond';
// TODO(user): change SITE_URL to the real live domain before first deploy.

export const SITE = {
  /** Wordmark shown in the sidebar, footer and `<title>` suffix. */
  wordmark: 'DevToolsList',
  /** Canonical origin (no trailing slash). */
  url: SITE_URL,
  /** Default meta description / footer blurb. */
  tagline:
    'Ready-to-use bot prompts for Grok Bot, Rakazo, and every AI agent you already use. Copy one, connect your tools, done.',
  /** Public GitHub repository for this redesign. */
  repoUrl: 'https://github.com/DashingMZA/devtoolslist',
  contributingUrl:
    'https://github.com/DashingMZA/devtoolslist/blob/main/CONTRIBUTING.md',
  /** Where the catalog data originally comes from. */
  sourceRepoUrl: 'https://github.com/DashingMZA/botdirectory.ai',
  sourceSiteUrl: 'https://botdirectory.ai',
} as const;
