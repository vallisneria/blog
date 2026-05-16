import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';

/** `.md` frontmatter 파싱 직후의 원본 형태. date는 js-yaml이 Date로 파싱할 수 있어 `string | Date`. */
export interface PostFrontmatter {
	title: string;
	date: string | Date;
	tags?: string[];
	draft?: boolean;
	excerpt?: string;
}

/** 앱 전반에서 소비하는 정규화된 형태. date는 항상 `YYYY-MM-DD`, slug는 파일명에서 채워짐. */
export interface PostMeta {
	title: string;
	date: string;
	slug: string;
	tags?: string[];
	excerpt?: string;
}

export interface LoadedPost {
	content: Component;
	meta: PostMeta;
}

// 콘텐츠 디렉토리에 대한 단일 진입점. 라우트에서 직접 import.meta.glob을 호출하지 않도록 이 모듈에 집중시킨다.
// eager: 목록 페이지에서 메타데이터만 즉시 필요할 때.
// lazy: 단일 글 페이지에서 본문 컴포넌트를 코드 스플리팅 친화적으로 로드할 때.
const eagerPosts = import.meta.glob<{ metadata: PostFrontmatter }>('/content/posts/*.md', {
	eager: true
});
const lazyPosts = import.meta.glob<{ default: Component; metadata: PostFrontmatter }>(
	'/content/posts/*.md'
);

function pathToSlug(path: string): string {
	return path.split('/').pop()!.replace('.md', '');
}

function isHidden(metadata: PostFrontmatter): boolean {
	// draft는 프로덕션 빌드에서만 숨김. dev 서버에서는 미리보기를 위해 노출.
	return !!metadata.draft && !import.meta.env.DEV;
}

export function normalizeFrontmatter(frontmatter: PostFrontmatter, slug: string): PostMeta {
	// mdsvex가 compile-time에 Date를 ISO 문자열로 직렬화하므로 런타임에서는 보통 string으로 들어오지만,
	// 타입상 Date 가능성도 닫아두지 않음. 어느 쪽이든 앞 10자(YYYY-MM-DD)만 취함.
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
	const posts: PostMeta[] = [];
	for (const path in eagerPosts) {
		const { metadata } = eagerPosts[path];
		if (isHidden(metadata)) continue;
		posts.push(normalizeFrontmatter(metadata, pathToSlug(path)));
	}
	posts.sort((a, b) => b.date.localeCompare(a.date));
	return posts;
}

export async function loadPost(slug: string): Promise<LoadedPost> {
	const loader = lazyPosts[`/content/posts/${slug}.md`];
	if (!loader) {
		throw error(404, 'Post not found');
	}
	const post = await loader();
	if (isHidden(post.metadata)) {
		throw error(404, 'Post not found');
	}
	return {
		content: post.default,
		meta: normalizeFrontmatter(post.metadata, slug)
	};
}
