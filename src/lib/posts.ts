export interface PostMeta {
  title: string;
  date: string;
  slug: string;
  excerpt?: string;
  tags?: string[];
}

export interface Post extends PostMeta {
  content: any;
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const modules = import.meta.glob<{ default: unknown, metadata: PostMeta }>('/content/posts/*.md', { eager: true });

  const posts: PostMeta[] = [];
  for (const path in modules) {
    const mod = modules[path];
    const slug = path.split('/').pop()!.replace('.md', '');

    posts.push({
      ...mod.metadata,
      slug
    });
  }

  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}
