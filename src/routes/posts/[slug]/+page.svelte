<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLink from '$lib/components/ArrowLink.svelte';
	import MovieCardSmall from '$lib/components/MovieCardSmall.svelte';
	import PostProse from '$lib/components/PostProse.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
	import { formatDateTime } from '$lib/date';

	let { data } = $props();
</script>

<SiteMeta
	title={data.meta.title}
	description={data.meta.excerpt ?? '발리스네리아의 블로그 글.'}
	type="article"
/>

<article>
	<header>
		<h1>{data.meta.title}</h1>
		<time datetime={data.meta.publishedAt.toISOString()}>
			{formatDateTime(data.meta.publishedAt)}
		</time>

		<div class="tag-container">
			{#each data.meta.tags ?? [] as tag (tag)}
				<span class="tag">{tag}</span>
			{/each}
		</div>
	</header>

	{#if data.meta.movie}
		<MovieCardSmall movie={data.meta.movie} />
	{/if}

	<PostProse html={data.html} />

	<nav class="back">
		<ArrowLink href={resolve('/posts')} arrowDirection="left">Posts</ArrowLink>
	</nav>
</article>

<style>
	article {
		font-family: var(--serif);
		min-width: 95%;
		max-width: 45rem;
		margin-inline: auto;

		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	header {
		background-color: var(--bg);
		padding: 1rem;

		border-width: 3px;
		border-color: var(--blueprint);
		border-style: double;
	}

	header h1 {
		font-weight: 700;
	}

	time {
		font-family: var(--mono);
	}

	.tag-container {
		font-family: var(--mono);
		display: flex;
		flex-direction: row;
		gap: 0.6rem;
	}

	.tag {
		font-family: var(--mono);
		font-size: 0.8rem;
		color: var(--accent);
	}

	.back {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--blueprint);
		font-size: 0.9rem;
	}
</style>
