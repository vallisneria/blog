<script lang="ts">
	/*
	eslint svelte/no-at-html-tags: "off" --

	SVG는 빌드타임에 ?raw로 들어오는 신뢰된 자산이라 XSS 리스크가 없음.
	*/

	import { onMount } from 'svelte';

	type FigureCategory = 'hero' | 'not-found' | 'internal-error';

	interface FigureProps {
		category: FigureCategory;
	}

	const FIGURE_LIST: Record<FigureCategory, string[]> = {
		hero: Object.values(
			import.meta.glob<string>(['./assets/hero/*.svg', '!./assets/hero/_*.svg'], {
				query: '?raw',
				import: 'default',
				eager: true
			})
		),
		'not-found': Object.values(
			import.meta.glob<string>('./assets/not-found/*.svg', {
				query: '?raw',
				import: 'default',
				eager: true
			})
		),
		'internal-error': Object.values(
			import.meta.glob<string>('./assets/internal-error/*.svg', {
				query: '?raw',
				import: 'default',
				eager: true
			})
		)
	};

	const { category }: FigureProps = $props();
	let selected = $state<string>();

	onMount(() => {
		const items = FIGURE_LIST[category];
		selected = items[Math.floor(Math.random() * items.length)];
	});
</script>

<div class="figure-slot" aria-hidden="true">
	{#if selected}
		{@html selected}
	{/if}
</div>

<style>
	.figure-slot {
		aspect-ratio: 1 / 1;
	}
</style>
