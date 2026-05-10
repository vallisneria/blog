import { error } from '@sveltejs/kit';

export async function load({ params }) {
  const modules = import.meta.glob('../../../../content/posts/*.md')
  const path = `../../../../content/posts/${params.slug}.md`

  const loader = modules[path]
  if (!loader) {
    throw error(404, 'Post not found')
  }

  const post = await loader()
  return {
    content: post.default,
    meta: post.metadata
  }
}
