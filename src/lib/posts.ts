export interface Post {
  title: string;
  date: string;
  description?: string;
  tags: string[];
  url: string;
}

const modules = import.meta.glob('../pages/posts/*.md', { eager: true }) as Record<
  string,
  { frontmatter: any; url: string }
>;

export const posts: Post[] = Object.values(modules)
  .map((m) => ({
    title: m.frontmatter.title,
    date: m.frontmatter.date,
    description: m.frontmatter.description,
    tags: m.frontmatter.tags ?? [],
    url: m.url,
  }))
  .sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const allTags: { name: string; count: number }[] = Object.entries(
  posts.reduce<Record<string, number>>((acc, p) => {
    for (const t of p.tags) acc[t] = (acc[t] ?? 0) + 1;
    return acc;
  }, {}),
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
