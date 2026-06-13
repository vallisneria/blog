<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import NowSection from '$lib/components/NowSection.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
</script>

<SiteMeta title="Vallisneria" description="Slow Notes." />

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
