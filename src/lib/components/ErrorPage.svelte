<script lang="ts">
	import { resolve } from '$app/paths';
	import Figure from './figure/Figure.svelte';

	interface ErrorPageProps {
		status: number;
	}

	const { status }: ErrorPageProps = $props();
</script>

<svelte:head>
	<meta name="robots" content="noindex" />

	{#if status === 404}
		<title>Not Found</title>
	{:else}
		<title>Error</title>
	{/if}
</svelte:head>

{#if status === 404}
	<div class="container">
		<div class="text">
			<h1>Not Found</h1>

			<p>페이지가 인덱스에서 사라진 것 같습니다.</p>

			<a class="go-to-home" href={resolve('/')}>→ /home</a>
		</div>

		<div class="image">
			<Figure category="not-found" />
		</div>
	</div>
{:else}
	<div class="container">
		<div class="text">
			<h1>Error</h1>

			<p>요청을 처리하는 중에 문제가 발생했습니다.</p>

			<a class="go-to-home" href={resolve('/')}>→ /home</a>
		</div>
	</div>
{/if}

<style>
	.container {
		width: 100%;

		display: flex;
		flex-direction: row;
	}

	.text {
		flex: 1 1 0;
	}

	.image {
		flex: 1 1 0;
		width: 100%;
		max-width: 500px;
	}

	a.go-to-home {
		color: inherit;
		text-decoration: none;
		font-family: var(--mono);
	}

	@media screen and (max-width: 500px) {
		.container {
			min-height: auto;
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>
