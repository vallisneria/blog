<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';

	interface ArrowLinkProps {
		href: ReturnType<typeof resolve>;
		arrowDirection?: 'up' | 'down' | 'left' | 'right';
		children: Snippet;
	}

	const { href, arrowDirection = 'right', children }: ArrowLinkProps = $props();
</script>

<a {href}>
	{#if arrowDirection == 'up'}
		<span aria-hidden="true">↑</span>
	{:else if arrowDirection == 'down'}
		<span aria-hidden="true">↓</span>
	{:else if arrowDirection == 'left'}
		<span aria-hidden="true">←</span>
	{:else}
		<span aria-hidden="true">→</span>
	{/if}

	{@render children()}
</a>

<style>
	a {
		font-family: var(--mono);
		text-decoration: none;
		color: inherit;
	}
</style>
