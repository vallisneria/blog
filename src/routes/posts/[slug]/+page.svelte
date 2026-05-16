<script lang="ts">
	import Prose from '$lib/components/Prose.svelte';

	let { data } = $props();
	const Content = $derived(data.content);
</script>

<svelte:head>
	<title>{data.meta.title}</title>
</svelte:head>

<article>
	<header>
		<h1>{data.meta.title}</h1>
		<time datetime={data.meta.date}>{data.meta.date}</time>

		<div class="tag-container">
			{#each data.meta.tags ?? [] as tag (tag)}
				<span class="tag">{tag}</span>
			{/each}
		</div>
	</header>

	<hr />

	<Prose>
		<Content />
	</Prose>
</article>

<style>
	article {
		font-family: var(--serif);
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
</style>
