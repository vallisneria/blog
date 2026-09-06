import { unified, type Processor } from 'unified';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkFrontmatter from 'remark-frontmatter';
import remarkParseFrontmatter from 'remark-parse-frontmatter';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import rehypeShiki from '@shikijs/rehype';
import { resolveMediaUrl } from '$lib/server/media';

interface HastNode {
	tagName?: string;
	properties?: Record<string, unknown>;
	children?: HastNode[];
}

function rehypeResolveMedia({ slug }: { slug: string }) {
	return (tree: unknown) => rewriteImages(tree as HastNode, slug);
}

function rewriteImages(node: HastNode, slug: string): void {
	const src = node.properties?.src;
	if (node.tagName === 'img' && typeof src === 'string') {
		node.properties!.src = resolveMediaUrl(src, slug);
	}
	node.children?.forEach((child) => rewriteImages(child, slug));
}

export async function markdownToHtml<T>(
	md: string,
	slug: string
): Promise<{ html: string; frontmatter: T }> {
	const file = await unified()
		.use(remarkParse)
		.use(remarkFrontmatter)
		.use(remarkParseFrontmatter)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize)
		.use(rehypeResolveMedia, { slug })
		.use(rehypeShiki, { themes: { light: 'github-light', dark: 'github-dark' } })
		.use(rehypeStringify)
		.process(md);

	return {
		html: String(file),
		frontmatter: file.data.frontmatter as T
	};
}

// process()는 컴파일러가 없으면 에러를 내므로, 본문을 직렬화하지 않는 빈 컴파일러를 단다.
// 목록/RSS처럼 frontmatter만 필요할 때 본문 변환(특히 Shiki)을 건너뛰기 위함.
function noopCompiler(this: Processor) {
	this.compiler = () => '';
}

/** 본문은 변환하지 않고 frontmatter만 추출한다. 목록 페이지에서 글 수만큼 호출되므로 가볍게 유지. */
export async function extractFrontmatter<T>(md: string): Promise<T> {
	const file = await unified()
		.use(remarkParse)
		.use(remarkFrontmatter)
		.use(remarkParseFrontmatter)
		.use(noopCompiler)
		.process(md);

	return file.data.frontmatter as T;
}
