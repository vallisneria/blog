import { loadPost } from '$lib/posts';

export async function load({ params }) {
	return loadPost(params.slug);
}
