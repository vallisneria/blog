import { unified, type Processor } from 'unified';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkFrontmatter from 'remark-frontmatter';
import remarkParseFrontmatter from 'remark-parse-frontmatter';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import rehypeShiki from '@shikijs/rehype';

export async function markdownToHtml<T>(md: string): Promise<{ html: string; frontmatter: T }> {
	const file = await unified()
		.use(remarkParse)
		.use(remarkFrontmatter)
		.use(remarkParseFrontmatter)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize)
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
