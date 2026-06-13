<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
</script>

<SiteMeta title="Colophon" description="이 사이트가 무엇으로, 어떻게 만들어졌는지." />

<PageTitle title="Colophon." />

<section>
	<h2>Built with</h2>
	<p>
		<a href="https://svelte.dev">SvelteKit</a>으로 만들고 정적 사이트로 빌드. 마크다운은
		<a href="https://unifiedjs.com">unified</a>(remark·rehype), 코드 하이라이팅은
		<a href="https://shiki.style">Shiki</a>.
	</p>

	<p>소스: <a href="https://git.sr.ht/~vallisneria/blog">SourceHut</a></p>
	<p>코드 MIT · 글 CC BY 4.0</p>
</section>

<section>
	<h2>Design</h2>
	<p>
		<a href="https://youtu.be/WWV7bVYCu5M">명일방주</a>에서 영감을 얻음. (&copy; Hypergryph)
	</p>

	<h3>Typography</h3>
	<ul>
		<li><a href="https://fonts.google.com/specimen/EB+Garamond">EB Garamond</a> — 본문 (OFL)</li>
		<li>
			<a href="https://fonts.google.com/noto/specimen/Noto+Serif+KR">Noto Serif KR</a> — 한글 본문 (OFL)
		</li>
		<li><a href="https://www.ibm.com/plex/">IBM Plex Mono</a> — 코드 (OFL)</li>
	</ul>
</section>

<section>
	<h2>Credit</h2>
	<div id="tmdb">
		<img class="tmdb-logo" src="/tmdb.svg" alt="The Movie Database (TMDB)" />
		<p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
	</div>
</section>

<style>
	p {
		margin-block: 0.5rem;
	}

	.tmdb-logo {
		width: 4rem;
		height: auto;
	}
</style>
