import { generateRssFeed, type RssFeed } from 'feedsmith';
import { getAllPosts, type PostMeta } from '$lib/server/posts';
import { SITE_URL } from '$lib/config';

export const prerender = true;

export async function GET() {
	const posts = await getAllPosts();

	return new Response(generateRssFeed(buildFeed(posts)), {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8'
		}
	});
}

function buildFeed(posts: PostMeta[]): RssFeed.Feed<Date> {
	return {
		title: 'Vallisneria',
		link: SITE_URL,
		description: 'Vallisneria blog',
		language: 'ko-KR',
		copyright: `${SITE_URL}/license`,
		generator: 'https://gitlab.com/vallisneria/blog',
		// 빌드 시각 대신 가장 최근 글의 날짜를 써서, 글이 바뀌지 않으면 피드도 바뀌지 않게 한다.
		lastBuildDate: posts[0]?.publishedAt,
		atom: {
			links: [{ href: `${SITE_URL}/rss.xml`, rel: 'self', type: 'application/rss+xml' }]
		},
		items: posts.map(buildItem)
	};
}

function buildItem(post: PostMeta): RssFeed.Item<Date> {
	const href = `${SITE_URL}/posts/${post.slug}`;

	return {
		title: post.title,
		link: href,
		guid: { value: href, isPermaLink: true },
		pubDate: post.publishedAt,
		description: post.excerpt,
		categories: post.tags?.map((tag) => ({ name: tag }))
	};
}
