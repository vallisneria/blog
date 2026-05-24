<script lang="ts">
	/* eslint svelte/no-at-html-tags: "off" */
	interface PostProseProps {
		html: string;
	}

	const { html }: PostProseProps = $props();
</script>

<div class="post-prose">
	{@html html}
</div>

<style>
	.post-prose {
		max-width: 40rem;
		line-height: 1.8;
		margin-inline: auto;
	}

	.post-prose :global(blockquote) {
		margin: 0;
		padding-inline: 0.5rem;
		border-left: 0.5rem solid var(--blueprint);
	}

	/* {@html} 콘텐츠에는 Svelte 스코핑이 적용되지 않으므로 :global 로 선택한다. */
	.post-prose :global(pre.shiki) {
		padding: 1rem;
		border-radius: 0.4rem;
		overflow-x: auto;
		font-family: var(--mono);
	}

	.post-prose :global(:not(pre) > code) {
		font-family: var(--mono);
		font-size: 0.9em;
	}

	/* Shiki 듀얼 테마: light 색은 인라인 style 로, dark 색은 --shiki-dark(-bg) 변수로 들어온다.
	   다크 모드에서 그 변수를 실제 색으로 적용한다. */
	@media (prefers-color-scheme: dark) {
		.post-prose :global(.shiki),
		.post-prose :global(.shiki span) {
			color: var(--shiki-dark) !important;
			background-color: var(--shiki-dark-bg) !important;
			font-style: var(--shiki-dark-font-style) !important;
			font-weight: var(--shiki-dark-font-weight) !important;
			text-decoration: var(--shiki-dark-text-decoration) !important;
		}
	}
</style>
