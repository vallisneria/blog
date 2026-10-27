import { getAllPosts } from '$lib/server/posts';
import { SITE_URL } from '$lib/config';

export const prerender = true;

interface Url {
	loc: string;
	lastmod?: string;
}

export async function GET(): Promise<Response> {
	const posts = await getAllPosts();

	const urls: Url[] = [
		{ loc: `${SITE_URL}/` },
		{ loc: `${SITE_URL}/posts` },
		{ loc: `${SITE_URL}/about` },
		{ loc: `${SITE_URL}/colophon` },
		{ loc: `${SITE_URL}/license` },
		...posts.map((post) => ({
			loc: `${SITE_URL}/posts/${post.slug}`,
			lastmod: post.publishedAt.toISOString()
		}))
	];

	return new Response(buildSitemap(urls), {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
}

function buildSitemap(urls: Url[]): string {
	return (
		'<?xml version="1.0" encoding="UTF-8"?>' +
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
		urls
			.map(
				(url) =>
					'<url>' +
					`<loc>${xmlEscape(url.loc)}</loc>` +
					(url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : '') +
					'</url>'
			)
			.join('') +
		'</urlset>'
	);
}

function xmlEscape(str: string): string {
	return str
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll("'", '&apos;')
		.replaceAll('"', '&quot;');
}
