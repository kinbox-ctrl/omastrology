import { SITE } from '../data/site';

/** Latest article titles from the existing blog, read at build time. Returns [] if it cannot be reached. */
export async function latestArticles(count: number): Promise<{ title: string; url: string }[]> {
  try {
    const res = await fetch(SITE.blog, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return [];
    const html = await res.text();
    const slugs = [...new Set([...html.matchAll(/blog-detail\.php\?slug=([a-z0-9-]+)/g)].map((m) => m[1]))];
    // Daily report slugs begin with their date; turn the slug into a readable title.
    const date = (s: string) => Date.parse(s.match(/^([a-z]+-\d{1,2}-\d{4})/)?.[1].replace(/-/g, ' ') ?? '') || 0;
    return slugs
      .sort((a, b) => date(b) - date(a))
      .slice(0, count)
      .map((slug) => ({
        url: new URL(`blog-detail.php?slug=${slug}`, SITE.blog).href,
        title: slug.replace(/-/g, ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase()),
      }));
  } catch {
    return [];
  }
}
