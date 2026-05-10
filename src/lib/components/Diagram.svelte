<script lang="ts">
	import diagram_a from '$lib/assets/hero-diagram-a-web-stack.svg?raw';
	import diagram_b from '$lib/assets/hero-diagram-b-data-pipeline.svg?raw';
	import diagram_c from '$lib/assets/hero-diagram-c-consensus.svg?raw';
	import diagram_d from '$lib/assets/hero-diagram-d-pubsub-bus.svg?raw';
	import diagram_e from '$lib/assets/hero-diagram-e-component-tree.svg?raw';
	import diagram_f from '$lib/assets/hero-diagram-f-crdt.svg?raw';
	import { onMount } from 'svelte';

	const DIAGRAM_LIST = [diagram_a, diagram_b, diagram_c, diagram_d, diagram_e, diagram_f];
	let selected = $state<string>();

	onMount(() => {
		const random_int = Math.floor(Math.random() * DIAGRAM_LIST.length);
		selected = DIAGRAM_LIST[random_int];
	});
</script>

<div class="diagram-slot" aria-hidden="true">
	{#if selected}
		{@html selected}
	{/if}
</div>

<style>
	.diagram-slot {
		aspect-ratio: 1 / 1;
	}
</style>
