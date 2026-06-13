<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import NowSection from '$lib/components/NowSection.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
</script>

<SiteMeta title="Vallisneria" description="법학, 소프트웨어, 그리고 읽고 본 것들에 대한 느린 기록." />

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
