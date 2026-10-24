import { getAllPosts, type PostMeta } from '$lib/server/posts';
import { SITE_URL } from '$lib/config';

export const prerender = true;

export async function GET() {
	const posts = await getAllPosts();

	return new Response(buildRss(posts), {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8'
		}
	});
}

function buildRss(items: PostMeta[]): string {
	return (
		'<?xml version="1.0" encoding="UTF-8"?>' +
		'<rss version="2.0">' +
		'<channel>' +
		'<title>Vallisneria</title>' +
		`<link>${SITE_URL}</link>` +
		'<description>Vallisneria blog</description>' +
		'<language>ko-KR</language>' +
		`<copyright>${SITE_URL}/license</copyright>` +
		'<generator>https://gitlab.com/vallisneria/blog</generator>' +
		items.map((item) => buildRssItem(item)).join('') +
		'</channel>' +
		'</rss>'
	);
}

function buildRssItem(item: PostMeta): string {
	const href = `${SITE_URL}/posts/${item.slug}`;

	return (
		'<item>' +
		`<title>${cdata(item.title)}</title>` +
		`<link>${cdata(href)}</link>` +
		`<guid isPermaLink="true">${cdata(href)}</guid>` +
		// 한국 시간으로 자정
		`<pubDate>${new Date(`${item.date}T00:00:00+09:00`).toUTCString()}</pubDate>` +
		(item.excerpt ? `<description>${cdata(item.excerpt)}</description>` : '') +
		(item.tags?.map((tag) => `<category>${cdata(tag)}</category>`).join('') ?? '') +
		'</item>'
	);
}

function cdata(s: string): string {
	return `<![CDATA[${s}]]>`;
}
