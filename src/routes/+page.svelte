<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import RecentPost from '$lib/components/RecentPost.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';

	const { data } = $props();
</script>

<SiteMeta title="Vallisneria" description="Slow Notes." />

<div class="home">
	<Hero />

	<RecentPost posts={data.recentPosts} />
</div>

<style>
	.home {
		display: flex;
		flex-direction: column;
		gap: 6rem;
	}
</style>
