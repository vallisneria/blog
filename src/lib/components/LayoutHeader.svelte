<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<header>
	<a class="site-name" href={resolve('/')}>Vallisneria</a>

	<nav>
		<a href={resolve('/posts')}>Posts</a>
		<a href={resolve('/about')}>About</a>
		<a href={resolve('/colophon')}>Colophon</a>
	</nav>
</header>

<style>
	header {
		padding-block: 1rem;
		padding-inline: clamp(1rem, 5vw, 2rem);

		display: flex;
		justify-content: space-between;
		align-items: center;

		border-bottom: 1px solid var(--blueprint);
	}

	header a {
		color: inherit;
	}

	header nav {
		display: flex;
		gap: 1.5rem;
	}

	header nav a {
		text-decoration: none;
	}

	header nav a:hover {
		text-decoration: underline;
	}

	a.site-name {
		font-style: italic;
		font-size: 1.2rem;
		font-weight: 500;
		text-decoration: none;
	}
</style>
