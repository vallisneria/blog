<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<footer>
	<div>
		Inspired by <a href="https://youtu.be/WWV7bVYCu5M">Arknights</a> (&copy; Hypergryph)
	</div>

	<nav>
		<a href="https://sr.ht/~vallisneria">SourceHut</a>
		<a href="https://gitlab.com/vallisneria">GitLab</a>
		<a href="https://bakedbean.xyz/@vallis_neria" rel="me">Mastodon</a>
		<a href={resolve('/rss.xml')}>RSS</a>
	</nav>

	<small>&copy; {new Date().getFullYear()} Vallisneria</small>
</footer>

<style>
	footer {
		padding-block: 1rem;
		padding-inline: 3rem;

		border-top: 1px solid var(--blueprint);

		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	a {
		color: inherit;
	}

	nav {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		gap: 1rem;
	}
</style>
