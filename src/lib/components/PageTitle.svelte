<script lang="ts">
	import type { Snippet } from 'svelte';

	interface PageTitleProps {
		title: string;
		description?: string | Snippet;
	}

	const { title, description }: PageTitleProps = $props();
</script>

<hgroup>
	<h1>{title}</h1>

	{#if typeof description === 'string'}
		<p>{description}</p>
	{:else if description}
		<p>{@render description()}</p>
	{/if}
</hgroup>

<style>
	hgroup {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	h1 {
		margin: 0;
	}

	p {
		margin: 0;
		font-size: 0.8rem;
		color: var(--accent);
	}
</style>
