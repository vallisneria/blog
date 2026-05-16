<script lang="ts">
	import type { Snippet } from 'svelte';

	interface ProseProps {
		children: Snippet;
	}

	const { children }: ProseProps = $props();
</script>

<div class="prose">
	{@render children()}
</div>
