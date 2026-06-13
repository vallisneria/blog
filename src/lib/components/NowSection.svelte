<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLink from './ArrowLink.svelte';
</script>

<section class="now">
	<h2 class="now-title">Now.</h2>
	<div class="now-content">
		<div class="now-updated">
			<span>updated</span>
			<time datetime="2026-05-01">2026-05-01</time>
		</div>

		<p>연휴를 맞이해 SvelteKit으로 블로그를 개설하다.</p>
		<p>소설 '미키 7'을 읽는 중.</p>
		<p>커피 없이 살 수 없다고 알려져 있다.</p>

		<div class="now-anchor">
			<ArrowLink href={resolve('/now')} arrowDirection="right">/now</ArrowLink>
		</div>
	</div>
</section>

<style>
	section.now {
		display: flex;
		gap: 2rem;

		width: 100%;
	}

	.now-title {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
	}

	div.now-content {
		flex-grow: 1;
	}

	div.now-updated {
		font-family: var(--mono);
		font-size: 0.9rem;
	}

	div.now-anchor {
		display: flex;
		flex-direction: row-reverse;
	}

	p {
		margin-block: 0.6rem;
	}
</style>
