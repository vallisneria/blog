import { error } from '@sveltejs/kit';
import { extractFrontmatter, markdownToHtml } from '$lib/server/markdown';
import { getMovie, type Movie } from '$lib/server/tmdb';

/** `.md` frontmatter 파싱 직후의 원본 형태. date는 YAML 파서가 Date로 줄 수 있어 `string | Date`. */
export interface PostFrontmatter {
	title: string;
	date: string | Date;
	tags?: string[];
	draft?: boolean;
	excerpt?: string;
	tmdbId?: number;
}

/** 앱 전반에서 소비하는 정규화된 형태. date는 항상 `YYYY-MM-DD`, slug는 파일명에서 채워짐. */
export interface PostMeta {
	title: string;
	date: string;
	slug: string;
	tags?: string[];
	excerpt?: string;
	movie?: Movie;
}

export interface LoadedPost {
	html: string;
	meta: PostMeta;
}

// 콘텐츠 디렉토리에 대한 단일 진입점. 라우트에서 직접 import.meta.glob을 호출하지 않도록 이 모듈에 집중시킨다.
// `?raw`로 마크다운 원문을 받아 markdown.ts 파이프라인에서 frontmatter/HTML로 변환한다.
// eager: 목록 페이지에서 모든 글의 frontmatter가 즉시 필요할 때.
// lazy: 단일 글 페이지에서 본문까지 변환할 글 하나만 로드할 때.
const eagerPosts = import.meta.glob('/content/posts/*/index.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;
const lazyPosts = import.meta.glob('/content/posts/*/index.md', {
	query: '?raw',
	import: 'default'
}) as Record<string, () => Promise<string>>;

function pathToSlug(path: string): string {
	return path.split('/').at(-2)!;
}

function isHidden(metadata: PostFrontmatter): boolean {
	// draft는 프로덕션 빌드에서만 숨김. dev 서버에서는 미리보기를 위해 노출.
	return !!metadata.draft && !import.meta.env.DEV;
}

export function normalizeFrontmatter(frontmatter: PostFrontmatter, slug: string): PostMeta {
	// YAML 파서가 날짜를 Date로 줄 수도, string으로 줄 수도 있어 어느 쪽이든 앞 10자(YYYY-MM-DD)만 취함.
	const isoString =
		frontmatter.date instanceof Date ? frontmatter.date.toISOString() : frontmatter.date;
	return {
		title: frontmatter.title,
		date: isoString.slice(0, 10),
		slug,
		tags: frontmatter.tags,
		excerpt: frontmatter.excerpt
	};
}

export async function getAllPosts(): Promise<PostMeta[]> {
	const parsed = await Promise.all(
		Object.entries(eagerPosts).map(async ([path, raw]) => ({
			frontmatter: await extractFrontmatter<PostFrontmatter>(raw),
			slug: pathToSlug(path)
		}))
	);
	return parsed
		.filter(({ frontmatter }) => !isHidden(frontmatter))
		.map(({ frontmatter, slug }) => normalizeFrontmatter(frontmatter, slug))
		.sort((a, b) => b.date.localeCompare(a.date));
}

export async function loadPost(slug: string): Promise<LoadedPost> {
	const loader = lazyPosts[`/content/posts/${slug}/index.md`];
	if (!loader) {
		throw error(404, 'Post not found');
	}
	const { html, frontmatter } = await markdownToHtml<PostFrontmatter>(await loader(), slug);
	if (isHidden(frontmatter)) {
		throw error(404, 'Post not found');
	}
	const meta = normalizeFrontmatter(frontmatter, slug);
	if (frontmatter.tmdbId !== undefined) {
		meta.movie = await getMovie(frontmatter.tmdbId, 'w342');
	}

	return { html, meta };
}
