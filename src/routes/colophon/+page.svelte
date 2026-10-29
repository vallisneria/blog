<script lang="ts">
	import { resolve, asset } from '$app/paths';
	import PageTitle from '$lib/components/PageTitle.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
</script>

<SiteMeta title="Colophon" description="이 사이트가 무엇으로, 어떻게 만들어졌는지." />

<PageTitle title="Colophon." />

<section>
	<h2>Built with</h2>

	<p>SvelteKit</p>
</section>

<section>
	<h2>라이선스</h2>

	<p>
		<a href={resolve('/license')}>License</a> 페이지를 확인해주세요.
	</p>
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
			<a href="https://fonts.google.com/specimen/Gowun+Batang">Gowun Batang</a> — 한글 본문 (OFL)
		</li>
		<li><a href="https://www.ibm.com/plex/">IBM Plex Mono</a> — 코드 (OFL)</li>
	</ul>
</section>

<section>
	<h2>Credit</h2>

	<section id="tmdb">
		<h3>TMDB</h3>
		<img class="tmdb-logo" src={asset('/tmdb.svg')} alt="The Movie Database (TMDB)" />
		<p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
	</section>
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
