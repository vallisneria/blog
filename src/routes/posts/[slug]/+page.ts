import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { PostMeta } from '$lib/posts';

export async function load({ params }) {
	const modules = import.meta.glob<{ default: Component; metadata: PostMeta }>(
		'../../../../content/posts/*.md'
	);
	const path = `../../../../content/posts/${params.slug}.md`;

	const loader = modules[path];
	if (!loader) {
		throw error(404, 'Post not found');
	}

	const post = await loader();
	return {
		content: post.default,
		meta: post.metadata
	};
}
