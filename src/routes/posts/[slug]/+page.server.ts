import { loadPost } from '$lib/server/posts';

export async function load({ params }) {
	return loadPost(params.slug);
}
