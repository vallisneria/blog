<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
</script>

<svelte:head>
	<title>Colophon</title>
</svelte:head>

<PageTitle title="Colophon." />

<section>
	<h2>Design</h2>
	<p>Inspired by <a href="https://youtu.be/WWV7bVYCu5M">Arknights</a> (&copy; Hypergryph)</p>
</section>

<section>
	<h2>Credit</h2>
	<div id="tmdb">
		<img class="tmdb-logo" src="/tmdb.svg" alt="The Movie Database (TMDB)" />
		<p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
	</div>
</section>

<style>
	.tmdb-logo {
		width: 4rem;
		height: auto;
	}
</style>
