import { getAllPosts } from '$lib/server/posts';

export async function load() {
	const posts = await getAllPosts();
	return { posts };
}
