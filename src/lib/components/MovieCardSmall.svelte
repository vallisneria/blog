<script lang="ts">
	import type { Movie } from '$lib/server/tmdb';

	interface MovieCardSmallProps {
		movie: Movie;
	}

	const { movie }: MovieCardSmallProps = $props();

	const year = movie.releaseDate?.split('-')[0];
</script>

<article class="container">
	<div class="poster">
		{#if movie.poster}<img src={movie.poster.toString()} alt="" />{/if}
	</div>

	<div class="data">
		<header>
			<b>{movie.title}</b>
			{#if movie.releaseDate}
				<time datetime={movie.releaseDate}>({year})</time>
			{/if}
		</header>

		<dl class="metadata">
			<dt>감독</dt>
			<dd>
				{#if movie.directors?.length}
					{movie.directors.join(', ')}
				{:else}
					<span class="unknown">알 수 없음</span>
				{/if}
			</dd>

			<dt>상영시간</dt>
			<dd>
				{#if movie.runtime}
					{movie.runtime}분
				{:else}
					<span class="unknown">-</span>
				{/if}
			</dd>

			<dt>장르</dt>
			<dd>
				{#if movie.genres.length}
					{movie.genres.join(', ')}
				{:else}
					<span class="unknown">알 수 없음</span>
				{/if}
			</dd>
		</dl>
	</div>
</article>

<style>
	article {
		display: flex;
		gap: 2rem;
		align-items: center;

		border: 1px solid var(--blueprint);
		padding: 0.8rem;

		background-color: var(--bg);
	}

	.poster {
		height: 130px;
		display: block;
	}

	.poster img {
		height: 100%;
	}

	.data {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	b {
		font-size: 1.2rem;
		margin: 0;
	}

	header {
		display: flex;
		flex-direction: row;
		gap: 0.4rem;
		align-items: end;
	}

	.metadata {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.6rem 1.2rem;
		margin: 0;
	}
</style>
