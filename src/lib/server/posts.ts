import { error } from '@sveltejs/kit';
import { extractFrontmatter, markdownToHtml } from '$lib/server/markdown';
import { getMovie, type Movie } from '$lib/server/tmdb';

/** `.md` frontmatter 파싱 직후의 원본 형태. 파서(yaml, core 스키마)는 date를 항상 문자열로 준다. */
export interface PostFrontmatter {
	title: string;
	date: string;
	tags?: string[];
	draft?: boolean;
	excerpt?: string;
	tmdbId?: number;
}

/** 앱 전반에서 소비하는 정규화된 형태. slug는 파일명에서 채워짐. 화면 표시는 `$lib/date`의 formatDate로. */
export interface PostMeta {
	title: string;
	publishedAt: Date;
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

// 시간대가 빠지면 빌드 머신 시간대(CI는 UTC)로 해석되므로 오프셋까지 반드시 요구한다.
const DATETIME_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;

function pathToSlug(path: string): string {
	return path.split('/').at(-2)!;
}

function isHidden(metadata: PostFrontmatter): boolean {
	// draft는 프로덕션 빌드에서만 숨김. dev 서버에서는 미리보기를 위해 노출.
	return !!metadata.draft && !import.meta.env.DEV;
}

export function normalizeFrontmatter(frontmatter: PostFrontmatter, slug: string): PostMeta {
	if (typeof frontmatter.date !== 'string' || !DATETIME_RE.test(frontmatter.date)) {
		throw new Error(
			`date는 시간대까지 적어야 합니다 (예: 2026-05-01T21:30+09:00): ${frontmatter.date} (글: ${slug})`
		);
	}
	return {
		title: frontmatter.title,
		publishedAt: new Date(frontmatter.date),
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
	return (
		parsed
			.filter(({ frontmatter }) => !isHidden(frontmatter))
			.map(({ frontmatter, slug }) => normalizeFrontmatter(frontmatter, slug))
			// 같은 시각이면 slug 역순으로 고정해 빌드마다 순서가 바뀌지 않게 한다.
			.sort(
				(a, b) => b.publishedAt.getTime() - a.publishedAt.getTime() || b.slug.localeCompare(a.slug)
			)
	);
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
