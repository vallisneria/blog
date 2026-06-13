import { getAllPosts } from '$lib/server/posts';

export async function load() {
	const allPosts = await getAllPosts();

	return {
		recentPosts: allPosts.slice(0, 3)
	};
}
