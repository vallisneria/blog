<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Prose {
		children: Snippet;
	}

	const { children }: Prose = $props();
</script>

<div class="prose">
	{@render children()}
</div>
