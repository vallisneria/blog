<script lang="ts">
	import Figure from '$lib/components/figure/Figure.svelte';
</script>

<section class="hero">
	<h1 class="hero-text">Slow<br />Notes.</h1>
	<div class="hero-image">
		<Figure category="hero" />
	</div>
</section>

<style>
	.hero {
		width: 100%;
		display: flex;

		justify-content: space-between;
	}

	.hero-text {
		flex: 1 1 0;
		margin: 0;
		font-size: 7rem;
		font-weight: normal;
		line-height: 1.1;
	}

	.hero-image {
		flex: 1 1 0;
		width: 100%;
		max-width: 500px;
	}

	@media screen and (max-width: 500px) {
		.hero {
			min-height: auto;
			flex-direction: column;
			align-items: flex-start;
		}

		.hero-text {
			font-size: 5rem;
		}
	}
</style>
