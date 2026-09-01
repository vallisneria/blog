<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Movie } from '$lib/server/tmdb';

	interface MovieCardSmallProps {
		movie: Movie;
	}

	const { movie }: MovieCardSmallProps = $props();

	const year = $derived(movie.releaseDate?.split('-')[0]);
</script>

<article class="container">
	<div class="poster">
		{#if movie.poster}<img src={movie.poster.toString()} alt="" />{/if}
	</div>

	<div class="data">
		<header>
			<b class="title">
				<a href={`https://www.themoviedb.org/movie/${movie.tmdbId}`}>
					{movie.title}
				</a>
			</b>
			{#if movie.releaseDate}
				<time class="release-date" datetime={movie.releaseDate}>({year})</time>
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

		<a href={resolve('/colophon#tmdb')} class="tmdb">Powered by TMDB</a>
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
		height: 10rem;
		display: block;
	}

	.poster img {
		height: 100%;
	}

	.data {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 0.6rem;
	}

	.title {
		font-size: 1.2rem;
		margin: 0;

		overflow: hidden;
		display: -webkit-box;
		line-clamp: 1;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
	}

	.release-date {
		font-size: 0.8rem;
	}

	a {
		text-decoration: inherit;
	}

	a:hover {
		text-decoration: underline;
	}

	header {
		display: flex;
		flex-direction: row;
		gap: 0.4rem;
		align-items: center;
	}

	.metadata {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.6rem 1.2rem;
		margin: 0;
	}

	.tmdb {
		font-size: 0.7rem;
		font-family: var(--mono);
		opacity: 0.55;
		margin-inline-start: auto;
	}
</style>
