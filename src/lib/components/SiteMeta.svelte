<script lang="ts">
	import { page } from '$app/state';
	import { SITE_URL } from '$lib/config';

	interface SiteMetaProps {
		title: string;
		description: string;
		/** og:type. 글 상세는 'article', 그 외는 'website'. */
		type?: 'website' | 'article';
	}

	const { title, description, type = 'website' }: SiteMetaProps = $props();

	// 프리렌더 시 page.url.origin이 플레이스홀더일 수 있어 SITE_URL로 절대 URL을 구성한다.
	const canonical = $derived(`${SITE_URL}${page.url.pathname}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonical} />
</svelte:head>
