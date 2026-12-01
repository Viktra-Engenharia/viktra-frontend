import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts show only in dev so the template can be previewed. */
export async function getPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** URL-safe slug for a category (tag): "Energia Solar" -> "energia-solar". */
export function slugifyTag(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface BlogCategory {
  slug: string;
  name: string;
  count: number;
}

export function getCategories(posts: BlogPost[]): BlogCategory[] {
  const map = new Map<string, BlogCategory>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugifyTag(tag);
      if (!slug) continue;
      const entry = map.get(slug);
      if (entry) entry.count += 1;
      else map.set(slug, { slug, name: tag, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
}

export function postsByTag(posts: BlogPost[], slug: string): BlogPost[] {
  return posts.filter((post) => post.data.tags.some((tag) => slugifyTag(tag) === slug));
}

/** Related posts: most shared tags first, then newest. */
export function relatedPosts(posts: BlogPost[], current: BlogPost, limit = 3): BlogPost[] {
  const mine = new Set(current.data.tags.map(slugifyTag));
  return posts
    .filter((post) => post.id !== current.id)
    .map((post) => ({ post, shared: post.data.tags.filter((tag) => mine.has(slugifyTag(tag))).length }))
    .filter((item) => item.shared > 0)
    .sort((a, b) => b.shared - a.shared || b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf())
    .slice(0, limit)
    .map((item) => item.post);
}

/** Word count of the raw markdown body, ignoring code blocks and HTML comments. */
export function wordCount(body = ''): number {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Reading time in minutes (about 200 words per minute, minimum 1). */
export function readingTime(body = ''): number {
  return Math.max(1, Math.round(wordCount(body) / 200));
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
