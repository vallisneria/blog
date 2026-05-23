<script lang="ts">
	import favicon from '$lib/assets/vallisneria.png';
	import LayoutFooter from '$lib/components/LayoutFooter.svelte';
	import LayoutHeader from '$lib/components/LayoutHeader.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="alternate" type="application/rss+xml" title="Vallisneria" href="/rss.xml" />
</svelte:head>

<LayoutHeader />

<main>
	<div class="container">
		{@render children()}
	</div>
</main>

<LayoutFooter />

<style>
	main {
		flex-grow: 1;
		padding-inline: clamp(1rem, 5vw, 2rem);
		padding-block: 2rem;
	}

	.container {
		max-width: 800px;
		margin: 0 auto;

		display: flex;
		flex-direction: column;
		gap: 2rem;
	}
</style>
