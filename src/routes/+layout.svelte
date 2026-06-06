<script lang="ts">
	import { resolve } from '$app/paths';
	import LayoutFooter from '$lib/components/LayoutFooter.svelte';
	import LayoutHeader from '$lib/components/LayoutHeader.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="shortcut icon" href="/favicon.ico" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

	<link rel="alternate" type="application/rss+xml" title="Vallisneria" href={resolve('/rss.xml')} />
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
