import { markdownToHtml } from './markdown';

export interface NowFrontmatter {
	date: string | Date;
}

export interface Now {
	date: string;
	html: string;
}

const eager = import.meta.glob('/content/now/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

/**
 * Date 객체나 YYYY-MM-DD 포맷의 문자열을 받아 YYYY-MM-DD 포맷의 문자열로 반환합니다.
 */
function parseDate(date: string | Date): string {
	return new Date(date).toISOString().slice(0, 10);
}

export async function getAllNow(): Promise<Now[]> {
	const markdowns = Object.values(eager).map(markdownToHtml<NowFrontmatter>);
	const promiseMarkdown = await Promise.all(markdowns);
	return promiseMarkdown
		.map(({ frontmatter, html }) => ({
			date: parseDate(frontmatter.date),
			html
		}))
		.sort((a, b) => b.date.localeCompare(a.date));
}
