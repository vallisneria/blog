<footer>
	<dl>
		<dt>Design</dt>
		<dd>Inspired by <a href="https://youtu.be/WWV7bVYCu5M">Arknights</a> (&copy; Hypergryph)</dd>

		<dt>Built with</dt>
		<dd>SvelteKit &middot; mdsvex &middot; Cloudflare Pages</dd>
	</dl>
	<small>&copy; {new Date().getFullYear()} Vallisneria</small>
</footer>

<style>
	footer {
		padding-block: 1rem;
		padding-inline: 3rem;

		border-top: 1px solid var(--blueprint);

		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	dl {
		margin-block: 0;
		display: grid;
		grid-template-columns: max-content 1fr;
		column-gap: 2rem;
		row-gap: 0.25rem;
	}

	dt {
		font-weight: bold;
	}

	dd {
		margin: 0;
	}

	@media screen and (max-width: 500px) {
		dl {
			display: flex;
			flex-direction: column;
		}
	}
</style>
