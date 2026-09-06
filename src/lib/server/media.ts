const media: Record<string, string> = {
	...(import.meta.glob('/content/media/**', {
		query: '?url',
		import: 'default',
		eager: true
	}) as Record<string, string>),
	...(import.meta.glob(['/content/posts/*/*', '!/content/posts/*/*.md'], {
		query: '?url',
		import: 'default',
		eager: true
	}) as Record<string, string>)
};

const SHARED_PREFIX = '/media/';

function isExternal(src: string): boolean {
	return /^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('//');
}

export function resolveMediaUrl(src: string, slug: string): string {
	if (isExternal(src)) {
		return src;
	}

	const key = src.startsWith(SHARED_PREFIX)
		? `/content/media/${src.slice(SHARED_PREFIX.length)}`
		: `/content/posts/${slug}/${src.replace(/^\.\//, '')}`;

	const url = media[key];
	if (!url) {
		throw new Error(`이미지를 찾을 수 없습니다: ${src} (글: ${slug})`);
	}
	return url;
}
