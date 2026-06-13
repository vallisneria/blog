<script lang="ts">
	import { resolve } from '$app/paths';
	import LayoutFooter from '$lib/components/LayoutFooter.svelte';
	import LayoutHeader from '$lib/components/LayoutHeader.svelte';
	import { SITE_URL } from '$lib/config';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="shortcut icon" href="/favicon.ico" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

	<link rel="alternate" type="application/rss+xml" title="Vallisneria" href={resolve('/rss.xml')} />

	<meta property="og:site_name" content="Vallisneria" />
	<meta property="og:locale" content="ko_KR" />
	<meta property="og:image" content={`${SITE_URL}/og.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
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
