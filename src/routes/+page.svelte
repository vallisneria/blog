<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import NowSection from '$lib/components/NowSection.svelte';
</script>

<svelte:head>
	<title>Vallisneria</title>
</svelte:head>

<div class="home">
	<Hero />

	<NowSection />
</div>

<style>
	.home {
		display: flex;
		flex-direction: column;
		gap: 6rem;
	}
</style>
